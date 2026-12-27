import { run, ease, ramp, pop, sway, mix } from './stage.js';
import { shape, line, echo, disc, rays, at, inside, lens, turn, flood, word, flower, bird, INK, PINK, ORANGE, YELLOW, LIME, GREEN, TEAL, BLUE, VIOLET, CREAM, RED } from './trip.js';
const { sin, cos, PI, sqrt, max } = Math, B = 0.5, beat = (t) => (1 - (t % B) / B) ** 2;

// 1. half an orange that is also a sun. r: its size
function orange(t, r) {
  echo(disc(0, 0, r), [LIME, YELLOW, TEAL, CREAM], t * 1.5, { n: 6, wide: 24 }); shape(disc(0, 0, r), ORANGE, 10); shape(disc(0, 0, r * 0.87), CREAM, 5);
  for (let i = 0; i < 9; i++) at(0, 0, () => shape(`M0 ${-r * 0.12}L${r * 0.2} ${-r * 0.62}Q${r * 0.2} ${-r * 0.8} 0 ${-r * 0.8}Q${-r * 0.2} ${-r * 0.8} ${-r * 0.2} ${-r * 0.62}Z`, turn([ORANGE, YELLOW, RED], i), 6), { r: i / 9 * PI * 2 });
}
// 2. a glass, and a straw
const GLASS = 'M-150 -330H150L112 0H-112Z';
function glass(t, full) { line('M40 -20L120 -470', INK, 34); line('M40 -20L120 -470', PINK, 20); inside(GLASS, () => { shape(disc(0, 0, 900), CREAM, 0); shape(`M-400 60V${-300 * full}${Array.from({ length: 9 }, (_, i) => `Q${-350 + i * 100} ${-300 * full + (i % 2 ? 26 : -26) * sin(t * 6)} ${-300 + i * 100} ${-300 * full}`).join('')}V60Z`, ORANGE, 8); for (let i = 0; i < 7; i++) { const k = (t * 0.6 + i * 0.29) % 1; shape(disc(-80 + i * 26, -290 * full * k, 9), YELLOW, 4); } }); shape(GLASS, null, 12); }

// 3. the story: it rises, it fills, and the words take the sky
function draw(t) {
  rays(360, 460, [VIOLET, PINK, VIOLET, BLUE], { n: 30, turn: t * 0.25, bend: 0.8 * sin(t) }); const up = ease(ramp(t, 0, 0.9)); at(360, mix(1500, 460, up), () => orange(t, 236 + 8 * beat(t)), { r: t * 0.7 });
  const k = ease(ramp(t, 1.4, 0.8)), arc = (r, q) => (u) => { const a = PI + (0.08 + 0.84 * u) * PI; return [360 + r * cos(a), 460 + r * sin(a) * q]; }; if (k > 0) { flood('JUICY', arc(mix(236, 356, k), 1.12), arc(238, 1), [CREAM, YELLOW, LIME], { t: t * 1.2, ink: 7, gap: 40 }); }
  shape('M-40 1340V1120Q180 1060 360 1120T760 1110V1340Z', GREEN, 10); at(360, 1200, () => glass(t, ease(ramp(t, 0.9, 1.4))), { s: 0.96 }); for (const s of [-1, 1]) flower(360 + s * 262, 1010, 58, s < 0 ? [CREAM, PINK, BLUE] : [YELLOW, CREAM, TEAL], t * s, { k: pop(t, 1.8 + s * 0.15, 0.5), stem: 150, look: [-s, -0.4] });
  if (t > 2.6) word('so good', 360, 812, 70, CREAM, { ink: 9, each: (i) => ({ y: 40 * (1 - pop(t, 2.6 + i * 0.05, 0.4)) + 8 * sin(t * 6 + i) }) }); for (let i = 0; i < 2; i++) { const q = (t * 0.32 + i * 0.5) % 1.2; bird(-120 + q * 980, 130 + 60 * i + 40 * sin(q * 8), 0.8, i ? TEAL : LIME, -0.1, sin(t * 12 + i)); }
  lens({ wave: 6, shift: 2.5 * beat(t), melt: 500 * (1 - ease(ramp(t, 0, 0.6))) ** 2 });
}
run({ draw, dur: 5, sounds: [...Array.from({ length: 10 }, (_, i) => [i * B, 'drum', i % 2 ? 0.5 : 0.95]), ...[1, 3, 5, 7, 9].map((i) => [i * B, 'clap', 0.4]), ...[40, 40, 43, 45, 47, 45, 43, 38, 40].map((n, i) => [i * B + 0.25, 'bass', 0.7, n]), ...[64, 71, 67, 74, 69, 71].map((n, i) => [0.5 + i * 0.75, 'guitar', 0.5, n]), [1.4, 'whoosh', 0.5], [2.6, 'pop', 0.6]] });
