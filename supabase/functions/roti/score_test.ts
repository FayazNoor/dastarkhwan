import { scoreRoti } from "./score.ts";

const circle = (k: number, wobble = 0) =>
  Array.from({ length: k }, (_, i) => {
    const t = (i / k) * 2 * Math.PI, r = 100 * (1 + wobble * Math.sin(7 * t));
    return [200 + r * Math.cos(t), 300 + r * Math.sin(t)];
  });

Deno.test("roti scores", () => {
  const perfect = scoreRoti(circle(60));
  const careful = scoreRoti(circle(60, 0.06));
  const line = scoreRoti(Array.from({ length: 40 }, (_, i) => [i * 10, i * 5]));
  const arc = scoreRoti(circle(60).slice(0, 25));
  const scribble = scoreRoti(Array.from({ length: 50 }, (_, i) => [((i * 37) % 13) * 20, ((i * 53) % 7) * 30]));
  console.log({ perfect, careful, line, arc, scribble });
  if (!(perfect > 90)) throw new Error(`perfect ${perfect}`);
  if (!(careful >= 85 && careful <= 97)) throw new Error(`careful ${careful}`);
  if (!(line < 40)) throw new Error(`line ${line}`);
  if (!(arc < 60)) throw new Error(`arc ${arc}`);
  if (!(scribble < 60)) throw new Error(`scribble ${scribble}`);
  if (scoreRoti([[0, 0]]) !== 0) throw new Error("too few points");
});
