import { fail, pick, serve } from "../_shared/common.ts";
import { scoreRoti } from "./score.ts";

const COMMENTS = {
  puffed: [
    "Mashallah, it puffed up! Now this is a roti I can show the khandaan.",
    "Perfectly round. Finally, beta, something to tell the neighbours about.",
    "Look at it puff! Even Dadi will say nothing, and Dadi always says something.",
  ],
  cloud: [
    "Not bad, beta. It's a cloud, but a nice cloud. Eatable.",
    "Almost round. Almost. Khala's daughter's are rounder, but okay, eat.",
    "Decent. It looks like a roti if you squint and have had chai.",
  ],
  burnt: [
    "Burnt. And shaped like a map of somewhere. Which country is this, beta?",
    "Is this a roti or the map of Punjab? Hand me the chappal and the tawa.",
    "Hai, it's burnt and it has corners. Rotis don't have corners, beta.",
  ],
};

serve(async ({ points }, user, admin) => {
  if (!Array.isArray(points) || points.length > 2000 ||
    !points.every((p) => Array.isArray(p) && Number.isFinite(p[0]) && Number.isFinite(p[1]))) fail("points must be [[x,y],...]");
  if (points.length < 20) fail("draw a full circle, beta");

  const { data: g } = await admin.from("guests").select("id").eq("id", user.id).maybeSingle();
  if (!g) fail("sit at the dastarkhwan first");
  const { data: recent } = await admin.from("roti").select("id").eq("guest_id", user.id)
    .gt("created_at", new Date(Date.now() - 3000).toISOString()).limit(1);
  if (recent?.length) fail("slow down, the tawa is still hot");

  const score = scoreRoti(points);
  const result = score >= 90 ? "puffed" : score >= 70 ? "cloud" : "burnt";
  const { error } = await admin.from("roti").insert({ guest_id: user.id, score });
  if (error) fail(error.message);
  return { score, comment: pick(COMMENTS[result]), result };
});
