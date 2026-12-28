# Psychedelic

**A psychedelic animation skill for AI agents.** Colours that vibrate, bands that run round every shape, letters that fill any space, tunnels, mirrors, flowers with eyes, and a lens that melts the whole picture. As the concert posters of the late sixties, but alive. All in code: no image generator and no footage.

<p align="center"><a href="https://skillshubmcp.com/en/skill/videos/"><img src="https://raw.githubusercontent.com/costacx/claymation/main/media/skillshub-videos-en.jpg" width="800" alt="SkillsHub MCP: Claude skills for making videos. Styles, skills and tools to create, animate and edit"></a></p>

<p align="center"><b>Looking for many more styles?</b> Visit <a href="https://skillshubmcp.com/en/skill/videos/">SkillsHub MCP</a>: visual styles, skills and tools to create, animate and edit videos with Claude, each one with its own page.</p>

<p align="center"><img src="media/demo.webp" width="300" alt="A grey robot turns on a radio. Colours come out of it, the garden dances and melts, a tunnel of coloured slabs opens, and the picture ends as a sixties poster"></p>

<p align="center"><a href="media/demo.mp4">Watch the full video with sound</a></p>

<p align="center"><img src="media/storyboard.jpg" width="800" alt="Ten frames of the example video"></p>

The storyboard reads from left to right, top row first. A grey robot turns the knob of its radio, and the music comes out in colours. It dances, flowers with eyes grow round it, and the whole garden melts. In the second row we go through a tunnel full of birds, and into a wheel of mirrors made of the robot's own face. Everything melts again, and drips into a poster where the letters fill a circle.

## Install

```bash
npx skills add costacx/psychedelic
```

Or copy `skills/psychedelic/` into your agent's skills folder. In the Claude app, zip that folder and upload it as a skill.

## Ask for it

> Use the psychedelic skill. Vertical 10-second psychedelic video: a needle touches a record, and bands of colour come out of it until they fill the picture. The name of the shop floods a circle, as in a poster of 1967. No prices.

> Use the psychedelic skill. An animated poster with our dates, which I will give you. The sun has a face, the letters follow its rays, and everything breathes with a slow drum.

More prompts, and a step-by-step guide, in the [mini manual](skills/psychedelic/MANUAL.md).

## What it does

- **Bands of colour** that run round any shape.
- **Letters that flood** the space between two curves, so a word can be a circle, a bottle or a sun.
- **Rays that bend, tunnels of slabs and mirrors.**
- **A lens** with waves, whirls, drips and colours that separate.
- **Wheels of colour** that turn, and a way to go from grey to all of it.
- **Flowers with eyes, and birds,** ready to use.
- **Thick outlines and the grain of a print.**
- **MP4 export** in any size, with a slow bass, guitar and a hand drum.

## Frames

| | | |
|---|---|---|
| ![The robot dances inside its bands of colour](media/frame-1.jpg) | ![A wheel of mirrors made with its face](media/frame-2.jpg) | ![The poster, with letters that fill a circle](media/frame-3.jpg) |

## A second example

![Five frames of a psychedelic poster of an orange that is a sun](media/example-2.jpg)

Half an orange comes up as a sun, a glass fills, and the word "juicy" takes the sky. The scene is in [`examples/juice.js`](skills/psychedelic/examples/juice.js), and the manual explains it.

## Try it without an agent

You need Python, Chrome and ffmpeg.

```bash
pip install -r skills/psychedelic/scripts/requirements.txt
python3 skills/psychedelic/scripts/capture.py skills/psychedelic/assets sheet   # contact sheet
python3 skills/psychedelic/scripts/capture.py skills/psychedelic/assets video   # 1080x1920 MP4
```

To play it live, without sound, run `python3 -m http.server -d skills/psychedelic/assets` and open `http://localhost:8000`.

## More animation skills

| Skill | Look |
|---|---|
| [claymation](https://github.com/costacx/claymation) | plasticine sculpted by hand, fingerprints included |
| [cubism](https://github.com/costacx/cubism) | front and profile at once, in bold colour planes |
| [linocut](https://github.com/costacx/linocut) | white cuts carved into black ink |
| [pixel-art](https://github.com/costacx/pixel-art) | a true 180x320 grid, dithering and sprites |
| [needle-felting](https://github.com/costacx/needle-felting) | soft wool, fuzzy edges and felt leaves |
| [cardboard](https://github.com/costacx/cardboard) | boxes, tape and corrugated edges in 3D |
| [wooden-puppets](https://github.com/costacx/wooden-puppets) | carved blocks, chipped paint and twisted cord |
| [embroidery](https://github.com/costacx/embroidery) | satin stitch, frayed patches and a needle that sews |
| [cutout](https://github.com/costacx/cutout) | magazine cuttings, halftone dots and ransom-note letters |
| [origami](https://github.com/costacx/origami) | sheets that really fold, cranes and pleated forests |
| [surrealism](https://github.com/costacx/surrealism) | melting shapes, impossible objects and old varnish |
| [post-impressionism](https://github.com/costacx/post-impressionism) | thick strokes that follow a current, painted live |
| [pop-art](https://github.com/costacx/pop-art) | thick ink, dot screens and a big "POW!" |
| [bauhaus](https://github.com/costacx/bauhaus) | circles, squares and triangles that build a poster |
| [ukiyo-e](https://github.com/costacx/ukiyo-e) | a Japanese print, made colour by colour, that comes alive |
| [rubber-hose](https://github.com/costacx/rubber-hose) | a 1930s cartoon, with its worn film and its own band |
| [watercolor](https://github.com/costacx/watercolor) | a storybook page that takes colour where drops fall |
| [charcoal](https://github.com/costacx/charcoal) | a raw drawing that remembers every former pose |
| [shadow-puppetry](https://github.com/costacx/shadow-puppetry) | leather lace, a trembling flame and soft shadows |
| [german-expressionism](https://github.com/costacx/german-expressionism) | crooked painted streets and a shadow with its own will |
| [sand-animation](https://github.com/costacx/sand-animation) | sand on a lit glass, drawn and swept by a hand |
| [miniature-diorama](https://github.com/costacx/miniature-diorama) | a tiny painted town on a table, under a macro lens |
| [stained-glass](https://github.com/costacx/stained-glass) | coloured glass, lead and a sun that rises behind |
| [mosaic](https://github.com/costacx/mosaic) | small stones that fly in and make a picture |
| [chalkboard](https://github.com/costacx/chalkboard) | chalk, dust and a duster that never cleans well |
| [flipbook](https://github.com/costacx/flipbook) | pencil drawings on paper that a thumb makes run |
| [low-poly](https://github.com/costacx/low-poly) | a faceted world of flat triangles and clean light |
| [kinetic-typography](https://github.com/costacx/kinetic-typography) | words that act what they say |
| [oil-painting](https://github.com/costacx/oil-painting) | thick paint, canvas and a visible brush |
| [ink-wash](https://github.com/costacx/ink-wash) | black ink that spreads on wet rice paper |
| [blacklight](https://github.com/costacx/blacklight) | fluorescent paint that only glows in the dark |
| [steampunk-puppetry](https://github.com/costacx/steampunk-puppetry) | brass, gears, steam and strings |
| [pointillism](https://github.com/costacx/pointillism) | thousands of dots that mix in your eye |
| [art-nouveau](https://github.com/costacx/art-nouveau) | whiplash lines, flowers and golden halos |
| [paper-quilling](https://github.com/costacx/paper-quilling) | rolled strips of paper standing on their edge |
| [voxel-art](https://github.com/costacx/voxel-art) | a world of little cubes, built block by block |

They install the same way: `npx skills add costacx/<name>`.

## Credits

Made by Ricardo Xalma, [CostaCX](https://costacx.com).

MIT licensed. See [NOTICE](NOTICE.md) for the font and the CostaCX brand.

## ¿Hablas español?

<p align="center"><a href="https://skillshubmcp.com/skill/videos/"><img src="https://raw.githubusercontent.com/costacx/claymation/main/media/skillshub-videos-es.jpg" width="800" alt="SkillsHub MCP: skills de Claude para hacer vídeos. Estilos, skills y herramientas para crear, animar y editar"></a></p>

<p align="center"><b>¿Buscas muchos más estilos?</b> Entra en <a href="https://skillshubmcp.com/skill/videos/">SkillsHub MCP</a>: estilos visuales, skills y herramientas para crear, animar y editar vídeos con Claude, cada uno con su ficha.</p>
