# Mini manual

## 1. Make your first poster

Copy the `assets` folder, and replace `scene.js` with this. It is also in `examples/juice.js`:

```js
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
```

Look at it: `python3 scripts/capture.py FOLDER sheet 0.2 0.9 1.8 2.9 4.5`. Render it: `python3 scripts/capture.py FOLDER video`.

The picture is always 720 wide and 1280 tall, with (0, 0) at the top left. Shapes are SVG paths, or what `disc` and `box` give. Angles are in radians.

## 2. The tools

| Tool | What it does |
|---|---|
| `shape(d, color, line, ink)` | a flat shape with its thick outline |
| `echo(d, colors, t, {n, wide, ink})` | bands that run round a shape. Draw them before the shape |
| `rays(x, y, colors, {n, turn, bend, t})` | rays from a point. `bend` makes them turn |
| `tunnel(x, y, colors, {go, turn, twist, arms})` | slabs that come to us |
| `mirrors(x, y, n, fn, {turn})` | `fn` draws one slice to the right of (0, 0), and the mirrors do the rest |
| `flood(text, top, foot, colors, {gap, t})` | letters between two curves, see below |
| `word(text, x, y, h, color, {bend, each})` | a word on a line. `h` is the height of its capitals |
| `flower(x, y, r, colors, t, {k, look, stem})` `bird(x, y, s, color, r, flap)` | things of the garden |
| `disc(x, y, r, r2)` `box(x, y, w, h, corner)` | an oval and a box |
| `at(x, y, () => { … }, {r, s, a})` `inside(d, () => { … })` | groups, and drawing only inside a shape |
| `turn(colors, i, t, soft)` | the colour number `i` of a wheel, moved by `t` |
| `wake(color, k)` | the same colour, from grey, 0, to itself, 1 |
| `lens({wave, melt, swirl, eye, shift, grain})` | what the water does to the whole picture |

**Colours:** `PINK` `ORANGE` `YELLOW` `LIME` `GREEN` `TEAL` `BLUE` `VIOLET` `RED` `CREAM` `INK`, and the wheels `ACID`, `SUN` and `SEA`.

**Lens:** `wave` 0 to 20 · `melt` 0 to 600 · `swirl` in radians, round `eye: [x, y]` · `shift` 0 to 6, colours that separate · `grain` 0 or 1

**Time:** `sway(t, seconds, late)` swings from -1 to 1 · `ramp(t, start, dur)` and `ease(x)` go from 0 to 1 · `pop(t, start, dur)` goes a little too far · `mix(a, b, k)` goes from one value to another

## 3. Letters that fill a shape

`flood` needs two curves: where the heads of the letters are, and where their feet are. Each curve is a function that goes from left, 0, to right, 1, and gives a point:

```js
const top = (k) => [100 + 520 * k, 200 - 120 * Math.sin(k * Math.PI)];              // an arch
const foot = (k) => [100 + 520 * k, 420 + 30 * Math.sin(k * Math.PI * 2 + t * 2)];  // water
flood('SUMMER', top, foot, [PINK, ORANGE, YELLOW], { t });
```

To fill a bottle, a sun or a heart, cut it in two or three bands, and flood each one with a word. The curve between two words is the same for both, 20 units apart.

## 4. Colour that comes out of something

```js
const R = 1700 * ease(ramp(t, 1, 1));
drawIt(0);                                              // the grey world: every colour goes through wake(color, 0)
inside(disc(180, 1000, R), () => drawIt(1));            // and the same one with colour, inside a circle that grows
```

## 5. The sounds

Each sound is `[second, type, volume, more]`: `bass` and `guitar` with their note, `drum`, `clap`, `tick`, `pad` with its note a long chord, `fall` with its seconds for what melts, `whoosh`, `scratch`, `chime`, `pop`. Note 64 is an E. Slow is better: a beat of 0.42 or 0.5 seconds.

## Prompts to copy

**A record shop**
> Use the psychedelic skill. Vertical 10-second psychedelic video: a needle touches a record, and bands of colour come out of it until they fill the picture. The name of the shop floods a circle, as in a poster of 1967. No prices.

**A festival**
> Use the psychedelic skill. An animated poster with our dates, which I will give you. The sun has a face, the letters follow its rays, and everything breathes with a slow drum.

**An ice cream**
> Use the psychedelic skill. An ice cream melts upwards. Its drops are flowers with eyes. Pink, orange and cream, on violet.

**A band**
> Use the psychedelic skill. Eight mirrors with a guitar, a hand and an eye that turn. At the end they open and show our logo, which I will describe.

**A still**
> Use the psychedelic skill. One vertical psychedelic poster of a snail that carries a city, with bands of colour round it, and no words.

To correct a result, name the piece and the change: "wider bands", "less water in the text", "violet and green only", "the tunnel slower".

## If it does not look right

| You see | Do this |
|---|---|
| I do not know where to look|Bands only round the hero, and rays with two colours |
| The words cannot be read|`lens({ wave: 3 })`, more `gap`, and a dark shape behind them |
| It looks like a children's drawing|Colours that fight more, and thicker bands |
| The colours are muddy|Do not mix them: `turn` without `soft` |
| It makes me dizzy|Move one thing: the bands or the background, not both |
| The letters are too thin|Bring the two curves nearer, or use a shorter word |
