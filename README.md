# ReadWell

A digital version of the phonics **word family flip books** — the spiral-bound
kind where the left flap flips through beginning sounds against a fixed ending,
so `ch` + `in` becomes **chin**, then `sk` + `in` becomes **skin**.

Built for a 6-year-old: big buttons, no reading required to use it, no accounts,
no ads, works offline.

## What's inside

- **40 flip books** (`-at`, `-in`, `-ock`, `-ake`, `-ight`, …) grouped into 8
  levels, from short-`a` CVC words through magic-`e` to vowel teams — 327 real
  words, each with a picture.
- **Flip** with the big ▲ ▼ buttons, a swipe, or the arrow keys.
- **🔊 Say it** — reads the word aloud.
- **🐢 Sound it out** — says the beginning sound, then the ending, then blends
  them into the word, lighting up each part as it goes.
- **🎯 Play a game** — the app says a word and your reader flips to find it, then
  taps the word to answer. Five rounds, then confetti.
- **⭐ Sticker book** — every word read earns a star; progress is saved on the
  device and shown per family on the home screen.

Speech uses the browser's built-in voice (Web Speech API), so there's nothing to
download and no audio files to ship. Letter sounds are respelled internally
(`b` → "buh", `sh` → "shhh") so the voice says the *sound*, not the letter name.

## Running it

It's plain HTML/CSS/JS — no build step, no dependencies.

```sh
python3 -m http.server 8000
# then open http://localhost:8000
```

Any static host works (GitHub Pages, Netlify, a folder on a tablet). On a phone
or tablet, use "Add to Home Screen" — the service worker caches everything, so it
opens full-screen and runs with no connection.

## Adding words

Everything lives in `data.js`. A flip book is one entry:

```js
{ rime: 'un', level: 4, color: '#d946ef', words: [
    { on: 'b', emoji: '🍞' }, { on: 'f', emoji: '🎉' }, { on: 's', emoji: '☀️' },
]}
```

`on` is the beginning sound (the flap) and `rime` is the ending (the fixed
page); the word and its family are filled in automatically. Two rules when
adding: every `on` + `rime` must make a real word, and check the combinations you
*leave out* as carefully as the ones you add — some onsets make words no
kindergartner should be reading (that's why `-uck` has no `f` or `s`).

## Files

| File | What it does |
| --- | --- |
| `index.html` | Screen markup: home shelf, flip book, sticker book |
| `styles.css` | The paper-and-spiral look, flip animation, big touch targets |
| `app.js` | Flipping, speech, the game, star tracking |
| `data.js` | Word families, onsets, pictures |
| `sw.js`, `manifest.json`, `icon.svg` | Offline / install-to-homescreen |
