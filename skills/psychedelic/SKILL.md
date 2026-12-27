---
name: psychedelic
description: >-
  Builds psychedelic animations, videos and posters in code: late sixties concert poster looks with vibrating colours,
  bands round every shape, letters that flood a space, spiral tunnels, kaleidoscopes, melting and waving pictures,
  exported as MP4 (vertical 9:16 or any size). Use when something should look psychedelic, groovy, trippy, hippie or
  like a sixties rock poster, or when the user asks for psicodélico. Not for pop art comics, seventies minimal
  stripes, vaporwave, or flashing strobe effects.
license: MIT
metadata:
  author: Ricardo Xalma (CostaCX)
  version: "1.0.0"
---

# Psychedelic

The style is **too much, in order**. Every place has something, but each thing has a clear shape and a thick edge. `assets/trip.js` has the tools, `assets/stage.js` the clock, and `assets/scene.js` a finished example.

Answer, and write the lettering, in the user's language.

## The seven rules

1. **Colours that fight.** Put pink on orange, blue on red, violet on green. Two neighbours with the same light vibrate.
2. **No empty place.** Rays, bands or water behind everything.
3. **Thick black outlines** hold it. Without them it is soup.
4. **Letters are shapes.** They fill a space. They do not sit on a line.
5. **Everything breathes with one beat,** and slowly.
6. **A face where nobody expects it:** in the sun, in a flower, in a wheel.
7. **Begin with something quiet.** Grey makes the colour louder.

## Steps

1. **Choose the thing that lets the colours out:** a knob, a door, a drop, a bite.
2. **Copy** `assets/` to a working folder. Rewrite `scene.js` for the user's subject: it is a CostaCX example, so change the hero, the words and the signature.
3. **Make a function for each scene,** from the back to the front: `rays` or `tunnel`, then `echo`, then the hero.
4. **Give the hero one outline path** as well, for its `echo`.
5. **Use `lens` once in each scene,** at the end.
6. **Contact sheet:** `python3 scripts/capture.py FOLDER sheet 1 3 5`. Look at one frame at full size too: `sheet 3 --size 1080x1920 --stills`.
7. **Video:** `python3 scripts/capture.py FOLDER video` writes `video.mp4` with sound. Watch it before delivering it.

`MANUAL.md` has every tool, a worked example and ready-made prompts. `examples/juice.js` is that example, ready to copy over `assets/scene.js`.

## How it moves

- **Bands run outwards,** between one and two steps in a second.
- **Things grow a little on each beat,** 5% or 8%.
- **To change the scene, melt it.** `melt` from 0 to 500 in a second, and in the next scene from 600 to 0.
- **A tunnel goes faster and faster,** and a wheel turns slowly until it does not.
- **No flashes.** The whole picture never changes from light to dark more than three times in a second.

## Before rendering

- [ ] The hero is found in one second.
- [ ] Words can be read when the lens is quiet.
- [ ] The lens is almost quiet in the signature: `wave` under 6.
- [ ] There are no flashes of the whole picture. They can hurt people with photosensitive epilepsy.
- [ ] For vertical social video: nothing important against the right edge or in the bottom fifth.

## Do not

- Draw drugs, or a joke about them, unless the user asks for a story that needs them.
- Copy a poster, a record cover or a band's name.
- Use soft shadows, 3D or photographs.
- Leave "COSTACX", its robot or its website in someone else's video.

## Requirements

`pip install -r scripts/requirements.txt`, Chrome or Chromium, and ffmpeg. The letters are included, so it works offline. They are those of the western European languages.
