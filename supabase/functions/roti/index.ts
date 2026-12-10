import { ai, fail, serve } from "../_shared/common.ts";
import { scoreRoti } from "./score.ts";

// fallbacks only: Ammi praises at 90+ and taunts below
const COMMENTS = {
  puffed: [
    "Mashallah, it puffed up! Now this is a roti I can show the khandaan.",
    "Perfectly round. Finally, beta, something to tell the neighbours about.",
    "Look at it puff! Even Dadi has nothing to say, and Dadi always has something to say.",
    "Round like the moon on Chand Raat. Who taught you? Not your father.",
    "Wah! This one goes in the photo album, next to your school certificate.",
  ],
  cloud: [
    "It's a cloud, beta. A nice cloud. But I asked for a roti.",
    "Almost round. Almost. Khala's daughter makes them rounder with her eyes closed.",
    "This looks like a roti only if you squint and have had three cups of chai.",
    "Half round, half mood. Like your exam results.",
    "Your cousin in Dubai sends rounder rotis on WhatsApp.",
    "Beta, the tawa is round. Just copy the tawa.",
    "This is not gol, this is 'gol-ish'. We don't serve gol-ish to guests.",
  ],
  burnt: [
    "Burnt, and shaped like a map of somewhere. Which country is this, beta?",
    "Rotis don't have corners, beta. Who taught you corners?",
    "Even the crows are refusing this one.",
    "I put the chappal down to see this. Now I am picking it up again.",
    "Is this a roti or a sketch of your bedroom floor?",
    "Pappu next door is six and makes better rotis. Pappu.",
    "This roti has seen things. Throw it to the neighbour's goat.",
  ],
};

serve(async ({ points, recent }, user, admin) => {
  if (!Array.isArray(points) || points.length > 2000 ||
    !points.every((p) => Array.isArray(p) && Number.isFinite(p[0]) && Number.isFinite(p[1]))) fail("points must be [[x,y],...]");
  if (points.length < 20) fail("Draw a full circle, beta. Not a comma.");
  const seen: string[] = Array.isArray(recent) ? recent.filter((r) => typeof r === "string").slice(-15).map((r) => r.slice(0, 200)) : [];

  const { data: g } = await admin.from("guests").select("id, name, dish").eq("id", user.id).maybeSingle();
  if (!g) fail("sit at the dastarkhwan first");
  const { data: hot } = await admin.from("roti").select("id").eq("guest_id", user.id)
    .gt("created_at", new Date(Date.now() - 3000).toISOString()).limit(1);
  if (hot?.length) fail("Slow down, the tawa is still hot.");

  const score = scoreRoti(points);
  const result = score >= 90 ? "puffed" : score >= 70 ? "cloud" : "burnt";
  const { error } = await admin.from("roti").insert({ guest_id: user.id, score });
  if (error) fail(error.message);

  const mood = score >= 90
    ? "The roti is round and puffed up. Praise them, proudly and a bit dramatically, like a Peshawari mother who rarely praises."
    : score >= 70
    ? "The roti came out shaped like a cloud. Taunt them: funny, sarcastic, compare them to someone else's child, a cousin, or the neighbour."
    : "The roti is burnt and badly shaped. Roast them hard but lovingly, the flying-chappal mother energy.";
  const line = await ai(
    "You are Ammi, a sharp Peshawari mother holding a chappal, judging her child's roti on the tawa. Talk like a real conversation, not one sentence: reply with 2 or 3 very short lines separated by newlines, each line under 26 characters, total under 80 characters (it must fit a small speech box). Example: Beta, idhar aao.\nYe roti hai?\nYa Swat ka naksha?\nWrite mostly English with a few desi words (beta, tawa, khala, chai). Funny and sarcastic, never mean. No religion, politics, looks or marriage. Never repeat or paraphrase a line you are told was already said. Reply with the lines only, no quotes.",
    `Child: ${g.name}. They brought ${g.dish || "nothing"} to the dastarkhwan. Roundness score: ${score}%. ${mood}\nAlready said (do not repeat): ${seen.join(" | ") || "nothing yet"}`,
  );
  const fallback = mixLine(result, seen);
  const clean = line?.replace(/^["']|["']$/g, "").split("\n").map((l) => l.trim()).filter(Boolean).slice(0, 4).join("\n");
  const comment = clean && clean.length <= MAX && !seen.includes(clean) ? clean : fallback.replace(/([.!?,]) /g, "$1\n");
  return { score, comment, result, ai: !!line };
});

// fallback that rarely repeats: one of the fixed lines, or a mixed taunt from parts (7x9x7 combos)
const OPEN = ["Hai hai, beta.", "Wah, kya baat hai. Not.", "Look at this.", "Beta, sit down.", "Oho.", "I am not angry, I am disappointed.", "Shabash. Sarcastically."];
const COMPARE = ["Your khala's daughter makes rounder ones in her sleep.", "Pappu next door is six and does better.", "Even the naanbai's cat could do better.",
  "Your cousin in Dubai sends rounder rotis on WhatsApp.", "The tawa is round, beta. Just copy the tawa.", "This looks like your handwriting.",
  "Dadi's rotis in 1985 were rounder, and she had no electricity.", "This is gol-ish. We don't serve gol-ish to guests.", "The neighbour's goat refused it."];
const CLOSE = ["Again. Now.", "Where is my chappal?", "Chai is getting cold because of you.", "Don't tell your father.", "We will not discuss this at dinner.",
  "Next one better be round.", "I'm telling your Chacha."];
const r = <T>(a: T[]) => a[Math.floor(Math.random() * a.length)];
const MAX = 80; // the speech cloud holds about 4 short lines
function mixLine(result: keyof typeof COMMENTS, seen: string[]) {
  for (let i = 0; i < 60; i++) {
    const parts = [Math.random() < 0.5 ? r(OPEN) : "", r(COMPARE), Math.random() < 0.7 ? r(CLOSE) : ""];
    const line = result === "puffed" || Math.random() < 0.25 ? r(COMMENTS[result]) : parts.filter(Boolean).join(" ");
    if (line.length <= MAX && !seen.includes(line)) return line;
  }
  return r(COMPARE);
}
