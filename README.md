# Illusions

Fourteen classic illusions plus two new designs, rendered live on `<canvas>`. Vanilla HTML/CSS/JS, no build step. The only external request is Google Fonts, for the UI type.

| # | Illusion | Source | Type |
|---|----------|--------|------|
| 1 | Lilac Chaser | Hinton, 2005 | animated |
| 2 | Motion-Induced Blindness | Bonneh, Cooperman & Sagi, 2001 | animated |
| 3 | Spiral Aftereffect | Addams 1834, Plateau 1850 | start screen; 10 s adapt / 10 s test, repeating; interactive: adaptation time, stone texture test |
| 4 | Stepping Feet | Anstis, 2001 | interactive: stripe contrast, speed |
| 5 | Breathing Square | Meyer & Dougherty 1990; Shiffrar & Pavel 1991 | interactive: occluder opacity, gap width |
| 6 | Rotating Snakes | Kitaoka 2003; Fraser & Wilcox 1979 | static image; interactive: colour, grey steps |
| 7 | Motion Silencing | Suchow & Alvarez, 2011 | animated (3 s still / 3 s turning); interactive: rotation speed, colour change rate |
| 8 | Checker Shadow | Adelson, 1995 | static; interactive: connecting bar, hide scene |
| 9 | Double Drift | Tse & Hsieh 2006; Shapiro et al. 2010; Lisi & Cavanagh 2015 | interactive: stripe drift, path tilt (nulling measure), true paths |
| 10 | Kinetic Depth | Wallach & O’Connell 1953; Ullman 1979 | interactive: shape, rotation speed, dots, depth cue, pause |
| 11 | Four Dots, One Place | new design built on the frame effect (Özkan et al. 2021) | interactive: path (square / line), time per side, frame travel, frame on/off, click marks |
| 12 | Fog Lamps | new design built on lightness scission (Anderson & Winawer 2005) | interactive: sweep speed, remove fog |
| 13 | Healing Grid | Kanai 2005; uniformity illusion: Otten et al. 2017 | start screen; static, 30 s progress bar until Stop; interactive: disorder, regular centre size, crosses or discs, new pattern |
| 14 | Jitter Aftereffect | Murakami & Cavanagh 1998; Murakami 2010 | start screen; 10 s flickering noise / 6 s still noise, repeating; interactive: adaptation time, grain, live version (flickering ring round a still disc) |
| 15 | Afterimage Filling-in | van Lier, Vergeer & Anstis 2009 | start screen; 4 s stars / 1.5 s outlines, repeating; interactive: star time, outline time, swap outlines, outlines off |
| 16 | Expansion Aftereffect | Vashistha & Clark 2026; Anstis 1967 | start screen; 15 s full-field sawtooth dimming / 6 s still texture, repeating; interactive: adaptation time, ramp period, test growth (nulling), brightening ramp |

### Mind (Разум)

Demos of cognition rather than vision. The outcome and explanation stay hidden until the demo is finished.

| # | Demo | Source | Type |
|---|------|--------|------|
| 17 | Oracle (Оракул) | Shannon 1953; Hagelbarger 1956; Aaronson; data: Guseva et al. 2023 | 200 F/J presses; a model bets on each press beforehand. Round 2 (100 presses) shows each bet after the press |
| 18 | Ninety Percent (Девяносто процентов) | Alpert & Raiffa 1969/1982; Fischhoff & Beyth 1975; Hell et al. 1988 | 5 questions: best guess + 90% range, predicted hits, then recall of each guess with the answer shown. Pool of 36 questions; unseen ones first |
| 19 | Who Started It? (Кто начал?) | new design; noise in the iterated prisoner's dilemma: Molander 1985, Wu & Axelrod 1995; Pronin, Lin & Ross 2002 | 30 rounds against tit-for-tat over a channel that turns two cooperations into defections (bot → player early, player → bot later); blame ratings from inside, then three records rated from outside, one of them the player's own |
| 20 | Your Principle (Твой принцип) | new design on cases by Foot, Thomson, Kamm; Cushman, Young & Hauser 2006; Hauser et al. 2007; Greene et al. 2009 | pick a principle, judge 10 trolley cases built as one-feature pairs; answers checked against 8 principles; a revised principle is tested on a reserve case it is predicted to get wrong (up to 3 times) |

### Hearing (Слух)

Sound is synthesised live with Web Audio; nothing is downloaded. A click starts it, since browsers allow sound only after one. Tritone Paradox, Octave Illusion and Speech to Song hide the outcome until the end, like the Mind demos.

| # | Illusion | Source | Type |
|---|----------|--------|------|
| 21 | Endless Staircase | Shepard 1964; Risset 1969 | interactive: steps or glide, direction, speed, bell width; speakers or headphones |
| 22 | Tritone Paradox | Deutsch 1986, 1991; Deutsch, Henthorn & Dolson 2004 | 24 Shepard-tone pairs a tritone apart, up or down; result: notes heard as higher on a circle, peak and consistency. Earlier results kept on the device (localStorage `tritone-log`) |
| 23 | Melody in the Noise | Cramer & Huggins 1958; Durlach 1963; Milne et al. 2021 | interactive: tunes, keys, band width, same noise in both ears; headphones only |
| 24 | Octave Illusion | Deutsch 1974; Deutsch & Roll 1976 | headphones only; what do you hear, before and after the channels are swapped; then what each ear gets, swap, tone length |
| 25 | Speech to Song | Deutsch 1995; Deutsch, Henthorn & Lapidis 2011; Tierney et al. 2013 | records one phrase from the microphone (stays in the tab); speech–song rating before and after ten repetitions; shift each repeat, pause length |

See also [`twophase/`](twophase/): a simulation of the DeF Two-Phase Law.

## Run

Open `index.html` directly in a browser, or serve the folder:

```bash
python3 -m http.server 8321
```

Timed illusions (adaptation, then a test) open on a start screen that lists the steps; nothing runs until Start. After Start they repeat until Pause or Stop (top of the controls); Stop brings the start screen back. No text appears on the stage during a run.

Keys: `←` `→` step through the current section, `1`–`9` pick a visual illusion, `F` fullscreen. The URL hash (`#lilac-chaser` etc.) selects an illusion.

Visual illusions are the main part of the app: numbered and open in the sidebar. Mind and Hearing sit below them in smaller type, unnumbered.

The EN / RU switcher in the sidebar sets the language of the whole app and remembers the choice. The first visit follows the browser language. Switching restarts the current illusion or demo in the new language: controls reset, and a Mind demo in progress starts over.

## Layout

- `design/waking-room/` — the Waking Room design system (tokens, components, brand book); see `CLAUDE.md`
- `css/style.css` — app styles, built only from Waking Room tokens
- `js/core.js` — registry, translation helpers (`tr`, `loc`), start screen (`addStart`), HiDPI canvas, animation loop, slider helper, sound helper (`createSound`: Listen button, volume, pause, limiter)
- `js/illusions/*.js` — one file per illusion; each pushes `{ id, title, credit, howto, expect, why, mount(stage, controls) }` onto `ILLUSIONS` and returns a cleanup function from `mount`
  (optional `section`, `lang`, `gated`; see the comment in `core.js`)
- `js/mind/*.js` — models behind the Mind demos; their question, case and rule text is Russian with `en` blocks
- `test/` — `ninety.test.js` (Девяносто процентов: parsing, scoring), `who.test.js` (Кто начал?: glitches, blame tracing, records),
  `principle.test.js` (Твой принцип: case pairs, rule fitting, challenges). Oracle checks: `oracle.test.js` (assertions), `oracle-bench.js` (simulated players),
  `oracle-real.js` (real people; needs the converted data of Guseva et al. 2023, [osf.io/z8rjx](https://osf.io/z8rjx/), CC BY 4.0).
  The model's population prior was fitted on even-numbered participants; `oracle-real.js` scores odd ones.
- `js/app.js` — section navigation (Visual first; Mind and Hearing secondary) and panel; script order in `index.html` sets the order within a section
