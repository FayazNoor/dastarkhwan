import { ai, fail, serve } from "../_shared/common.ts";

const CATS = ["Meat", "Rice", "Bread", "Snack", "Fast food", "Sweet", "Drink", "Vegetable and daal", "Other"];
// ponytail: tiny blocklist for the no-AI fallback; the AI path does the real filtering
const RUDE = /fuck|shit|bitch|cunt|bastard|slut|whore|nigg|porn|chutiya|bhenchod|madarchod|\b(ass|dick|fag|sex|kutta|kutti|harami|gandu|lund)\b/i; // word-bounded short ones so Lassi passes

serve(async ({ name }, user, admin) => {
  if (typeof name !== "string" || !name.trim()) fail("type a dish name");
  const raw = name.trim().slice(0, 60);

  let r: { ok?: boolean; reason?: string; clean_name?: string; category?: string; emoji?: string; desc?: string; warm?: boolean } | null = null;
  const out = await ai(
    "A guest at a Pakistani dastarkhwan typed a dish they brought. Reply JSON only: " +
      '{"ok": boolean, "reason": string, "clean_name": string, "category": string, "emoji": string, "desc": string, "warm": boolean}. ' +
      "ok=false for rude, offensive, sexual or nonsense names (not real food or drink); then reason is a short, funny but kind line. " +
      "clean_name: fixed spelling, Title Case, max 30 chars. category: one of " + CATS.join(", ") + ". emoji: one food emoji. " +
      "desc: one or two short sentences, max 180 characters, saying what the dish is and why people love it, and the city or region it is famous in if it has one. Plain, warm, factual; no jokes. " +
      "warm: true if it is normally served hot or warm (so it steams), false for cold drinks, chilled desserts, salads and room-temperature sweets.",
    raw,
    true,
  );
  try { r = out ? JSON.parse(out) : null; } catch { r = null; }

  if (!r || typeof r.ok !== "boolean") {
    const ok = /^[\p{L} ]{2,30}$/u.test(raw) && !RUDE.test(raw);
    r = ok
      ? { ok, clean_name: raw.replace(/\s+/g, " ").replace(/\b\p{L}/gu, (c: string) => c.toUpperCase()), category: "Other", emoji: "🍽️", desc: "", warm: false }
      : { ok, reason: "Ammi says that's not food. Try a real dish, beta (letters only, 2 to 30)." };
  }
  if (!r.ok) return { ok: false, reason: r.reason || "That doesn't sound like food, beta." };

  const dish = String(r.clean_name || raw).trim().slice(0, 30);
  const category = CATS.includes(r.category!) ? r.category! : "Other";
  const emoji = r.emoji && [...r.emoji].length <= 4 ? r.emoji : "🍽️";
  const desc = typeof r.desc === "string" && r.desc.trim() ? r.desc.trim().slice(0, 200) : null;
  const warm = r.warm === true;
  const { data, error } = await admin.from("guests")
    .update({ dish, dish_category: category, dish_emoji: emoji, dish_desc: desc, dish_warm: warm }).eq("id", user.id).select("id");
  if (error) fail(error.message);
  if (!data?.length) fail("sit at the dastarkhwan first");
  return { ok: true, dish, category, emoji, desc, warm };
});
