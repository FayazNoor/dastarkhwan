import { fail, serve } from "../_shared/common.ts";

serve(async ({ mode, answer, opponent_id }, user, admin) => {
  if (answer !== "offer" && answer !== "grab") fail("answer must be offer or grab");
  const me = user.id;
  const play = async (opp: string) => {
    const { data, error } = await admin.rpc("play_round", { p_me: me, p_opp: opp, p_answer: answer });
    if (error) fail(error.message);
    return data;
  };

  if (mode === "visit") {
    if (typeof opponent_id !== "string") fail("opponent_id required");
    return { round: await play(opponent_id) };
  }
  if (mode !== "plate") fail("mode must be plate or visit");

  const { data: g } = await admin.from("guests").select("col, side").eq("id", me).maybeSingle();
  if (!g) fail("sit at the dastarkhwan first");
  const { error } = await admin.from("answers")
    .upsert({ guest_id: me, answer, updated_at: new Date().toISOString() });
  if (error) fail(error.message);

  const { data: opp } = await admin.from("guests").select("id")
    .eq("col", g!.col).eq("side", 1 - g!.side).maybeSingle();
  if (!opp) return { round: null };
  const { data: oppAns } = await admin.from("answers").select("guest_id").eq("guest_id", opp.id).maybeSingle();
  const [lo, hi] = [me, opp.id].sort();
  const { data: met } = await admin.from("rounds").select("id").eq("pair_lo", lo).eq("pair_hi", hi).maybeSingle();
  if (!oppAns || met) return { round: null };
  return { round: await play(opp.id) };
});
