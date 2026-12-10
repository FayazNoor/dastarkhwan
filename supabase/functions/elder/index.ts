import { ai, fail, pick, serve } from "../_shared/common.ts";

const ELDERS: Record<string, string> = {
  dadi: "Dadi: dramatic, disappointed, compares everything to the old days",
  ammi: "Ammi: sharp, holds a chappal, compares you to someone else's child",
  chacha: "Chacha: gives lectures nobody asked for",
};

// {a},{b} = the two guests, {grabber}/{giver} for one-grabbed, {dish} = a dish on the table
const LINES: Record<string, Record<string, string[]>> = {
  dadi: {
    split: [
      "{a} and {b} split the kabab like civilised people. In my day this was normal, now it's a miracle.",
      "Both offered! {a}, {b}, finally some manners. Thora aur lo, both of you, the {dish} is getting cold.",
      "Shabash {a} and {b}. Half a kabab each, just like the old days when we shared one roti among nine.",
      "{a} offered, {b} offered. I could cry. Nobody shares like this since Qissa Khwani was quiet.",
    ],
    one: [
      "{grabber} grabbed the kabab while {giver} offered. In my day we would not even look at the last piece, beta.",
      "Hai hai, {grabber}! {giver} offered so sweetly and you pounced. The old days had more shame and more chai.",
      "{giver}, you are a good child. {grabber}, you will eat that kabab with my disappointment as chutney.",
      "{grabber} took it all. {giver} gave it all. Some things never change, only the {dish} gets smaller.",
    ],
    fall: [
      "{a} and {b} both grabbed and the kabab fell. That stain will outlive me, and I plan to live long.",
      "Both of you grabbed! Now the dastarkhwan has a grease stain forever. In my day the cloth was spotless.",
      "The kabab is on the cloth, {a} and {b}. My mother's dastarkhwan never saw such a day.",
      "Two hands, one kabab, zero manners. {a}, {b}, go sit with your shame and a cup of qehwa.",
    ],
  },
  ammi: {
    split: [
      "{a} and {b} shared nicely. See, when you want you can behave. Chappal stays down today.",
      "Both offered? Good. Khala's son never shares, tell him about this, {a} and {b}.",
      "Shabash {a}, shabash {b}. Now finish that {dish}, I didn't cook all day for leftovers.",
      "Half each, no fighting. {a}, {b}, write this date down, it won't happen again.",
    ],
    one: [
      "{grabber}! {giver} offered and you grabbed? Neighbour's son would never. Chappal is ready, beta.",
      "{giver} offered like a gentleman and {grabber} grabbed like a crow. Same table, different upbringing.",
      "{grabber}, put it back. Fine, don't. But {giver} is my favourite now, officially.",
      "{grabber} grabbed, {giver} gave. Guess who gets extra {dish} next time? Not you, {grabber}.",
    ],
    fall: [
      "Both of you grabbed and now the kabab is on my clean dastarkhwan. {a}, {b}, where is my chappal?",
      "Grease stain forever, thanks to {a} and {b}. Your cousins never drop food. Never.",
      "The kabab fell because you both pulled. Nobody eats it now. Happy, {a}? Happy, {b}?",
      "{a}, {b}, you couldn't share one kabab? Now the cloth remembers what you did. So do I.",
    ],
  },
  chacha: {
    split: [
      "You see, {a}, {b}, sharing is the foundation of all economics. Let me explain over chai for one hour.",
      "{a} and {b} split it. This is what I always say: half a kabab with respect is better than a full one alone.",
      "Very good, {a} and {b}. When I was your age I shared kababs with the whole mohalla. Uphill. Both ways.",
      "Both offered. Game theory, beta. I read about it once. Thora aur lo {dish} and I will tell you more.",
    ],
    one: [
      "{grabber}, let me tell you a story about a man who grabbed the last kabab. It's long. {giver} can leave.",
      "{giver} offered, {grabber} grabbed. Classic. In business also this happens, let me explain my 1994 shop.",
      "Listen {grabber}, short-term kabab, long-term regret. {giver}, you will be rewarded. Somehow. Later.",
      "{grabber} grabs, {giver} gives. This is why I always say, keep your {dish} close and your qehwa closer.",
    ],
    fall: [
      "{a} and {b} both grabbed and nobody ate. Exactly like every family property dispute I have advised on.",
      "The kabab fell. A lesson in cooperation, {a}, {b}. Sit, I will explain the grease stain's meaning.",
      "Both pulled, kabab dropped. Physics, beta. Also greed. Mostly greed. The stain stays forever, like my advice.",
      "{a}, {b}, if you had listened to me in the first place, this kabab would be in somebody's stomach.",
    ],
  },
};

const OUTCOME_TEXT: Record<string, string> = {
  split: "both offered, so the last kabab was split",
  a_grab: "{grabber} grabbed the last kabab while {giver} offered it",
  b_grab: "{grabber} grabbed the last kabab while {giver} offered it",
  fall: "both grabbed, the kabab fell, and left a grease stain on the cloth forever",
};

serve(async ({ round_id }, user, admin) => {
  const { data: r } = await admin.from("rounds").select("*").eq("id", round_id).maybeSingle();
  if (!r || (r.a !== user.id && r.b !== user.id)) fail("round not found");
  if (r.elder_line) return { elder: r.elder, line: r.elder_line };

  const { data: gs } = await admin.from("guests").select("id, name, dish, city").in("id", [r.a, r.b]);
  const A = gs?.find((g) => g.id === r.a) ?? { name: "guest", dish: null, city: null };
  const B = gs?.find((g) => g.id === r.b) ?? { name: "guest", dish: null, city: null };
  const [grabber, giver] = r.outcome === "b_grab" ? [B, A] : [A, B];
  const dish = (r.outcome === "split" || r.outcome === "fall" ? pick([A, B]) : grabber).dish || "kabab";
  const fill = (s: string) =>
    s.replaceAll("{a}", A.name).replaceAll("{b}", B.name).replaceAll("{grabber}", grabber.name)
      .replaceAll("{giver}", giver.name).replaceAll("{dish}", dish);

  const elder = pick(Object.keys(ELDERS));
  const line = (await ai(
    `You are ${ELDERS[elder]}, at a Peshawari dastarkhwan where two guests just fought over the last kabab. ` +
      "Write ONE short line, max 20 words, that both guests will read: address both or narrate. " +
      "Funny, a bit sarcastic, Peshawari family teasing, mostly English with desi words (thora aur lo, chai, qehwa, chappal, beta). " +
      "Never mean. No religion, politics, looks or marriage jokes. Reply with the line only, no quotes.",
    fill(`Guests: {a} (brought ${A.dish || "nothing"}, from ${A.city || "somewhere"}) and {b} (brought ${B.dish || "nothing"}, from ${B.city || "somewhere"}). What happened: ${OUTCOME_TEXT[r.outcome]}.`),
  ))?.replace(/^["']|["']$/g, "").slice(0, 200) ||
    fill(pick(LINES[elder][r.outcome === "split" ? "split" : r.outcome === "fall" ? "fall" : "one"]));

  await admin.from("rounds").update({ elder, elder_line: line }).eq("id", r.id);
  return { elder, line };
});
