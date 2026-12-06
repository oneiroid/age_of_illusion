# Illusions

Ten classic illusions plus two new designs, rendered live on `<canvas>`. Vanilla HTML/CSS/JS, no build step. The only external request is Google Fonts, for the UI type.

| # | Illusion | Source | Type |
|---|----------|--------|------|
| 1 | Lilac Chaser | Hinton, 2005 | animated |
| 2 | Motion-Induced Blindness | Bonneh, Cooperman & Sagi, 2001 | animated |
| 3 | Spiral Aftereffect | Addams 1834, Plateau 1850 | animated (30 s adapt / 15 s test loop) |
| 4 | Stepping Feet | Anstis, 2001 | interactive: stripe contrast, speed |
| 5 | Breathing Square | Meyer & Dougherty 1990; Shiffrar & Pavel 1991 | interactive: occluder opacity, gap width |
| 6 | Rotating Snakes | Kitaoka 2003; Fraser & Wilcox 1979 | static image; interactive: colour, grey steps |
| 7 | Motion Silencing | Suchow & Alvarez, 2011 | animated (3 s still / 3 s turning); interactive: rotation speed, colour change rate |
| 8 | Checker Shadow | Adelson, 1995 | static; interactive: connecting bar, hide scene |
| 9 | Double Drift | Tse & Hsieh 2006; Shapiro et al. 2010; Lisi & Cavanagh 2015 | interactive: stripe drift, path tilt (nulling measure), true paths |
| 10 | Kinetic Depth | Wallach & O’Connell 1953; Ullman 1979 | interactive: shape, rotation speed, dots, depth cue, pause |
| 11 | Four Dots, One Place | new design built on the frame effect (Özkan et al. 2021) | interactive: path (square / line), time per side, frame travel, frame on/off, click marks |
| 12 | Fog Lamps | new design built on lightness scission (Anderson & Winawer 2005) | interactive: sweep speed, remove fog |

### Разум (Mind, in Russian)

Demos of cognition rather than vision. The outcome and explanation stay hidden until the demo is finished.

| # | Demo | Source | Type |
|---|------|--------|------|
| 13 | Оракул (Oracle) | Shannon 1953; Hagelbarger 1956; Aaronson; data: Guseva et al. 2023 | 200 F/J presses; a model bets on each press beforehand. Round 2 (100 presses) shows each bet after the press |
| 14 | Девяносто процентов (Ninety percent) | Alpert & Raiffa 1969/1982; Fischhoff & Beyth 1975; Hell et al. 1988 | 5 questions: best guess + 90% range, predicted hits, then recall of each guess with the answer shown. Pool of 36 questions; unseen ones first |
| 15 | Кто начал? (Who started it?) | new design; noise in the iterated prisoner's dilemma: Molander 1985, Wu & Axelrod 1995; Pronin, Lin & Ross 2002 | 30 rounds against tit-for-tat over a channel that turns two cooperations into defections (bot → player early, player → bot later); blame ratings from inside, then three records rated from outside, one of them the player's own |
| 16 | Твой принцип (Your principle) | new design on cases by Foot, Thomson, Kamm; Cushman, Young & Hauser 2006; Hauser et al. 2007; Greene et al. 2009 | pick a principle, judge 10 trolley cases built as one-feature pairs; answers checked against 8 principles; a revised principle is tested on a reserve case it is predicted to get wrong (up to 3 times) |

### Слух (Hearing)

Sound is synthesised live with Web Audio; nothing is downloaded. A click starts it, since browsers allow sound only after one. Tritone Paradox, Octave Illusion and Speech to Song hide the outcome until the end, like the Разум demos.

| # | Illusion | Source | Type |
|---|----------|--------|------|
| 17 | Endless Staircase | Shepard 1964; Risset 1969 | interactive: steps or glide, direction, speed, bell width; speakers or headphones |
| 18 | Tritone Paradox | Deutsch 1986, 1991; Deutsch, Henthorn & Dolson 2004 | 24 Shepard-tone pairs a tritone apart, up or down; result: notes heard as higher on a circle, peak and consistency. Earlier results kept on the device (localStorage `tritone-log`) |
| 19 | Melody in the Noise | Cramer & Huggins 1958; Durlach 1963; Milne et al. 2021 | interactive: tunes, keys, band width, same noise in both ears; headphones only |
| 20 | Octave Illusion | Deutsch 1974; Deutsch & Roll 1976 | headphones only; what do you hear, before and after the channels are swapped; then what each ear gets, swap, tone length |
| 21 | Speech to Song | Deutsch 1995; Deutsch, Henthorn & Lapidis 2011; Tierney et al. 2013 | records one phrase from the microphone (stays in the tab); speech–song rating before and after ten repetitions; shift each repeat, pause length |

See also [`twophase/`](twophase/): a simulation of the DeF Two-Phase Law.

## Run

Open `index.html` directly in a browser, or serve the folder:

```bash
python3 -m http.server 8321
```

Keys: `←` `→` step through the current section, `1`–`9` pick a visual illusion, `F` fullscreen. The URL hash (`#lilac-chaser` etc.) selects an illusion.

Visual illusions are the main part of the app: numbered and open in the sidebar. Разум and Слух sit below them in smaller type, unnumbered.

The EN / RU switcher in the sidebar sets the language of the interface and the visual illusions, and remembers the choice. The first visit follows the browser language. Switching restarts the current visual illusion and resets its controls. Разум demos are Russian only and keep running.

## Layout

- `design/waking-room/` — the Waking Room design system (tokens, components, brand book); see `CLAUDE.md`
- `css/style.css` — app styles, built only from Waking Room tokens
- `js/core.js` — registry, HiDPI canvas, animation loop, slider helper, sound helper (`createSound`: Listen button, volume, pause, limiter)
- `js/illusions/*.js` — one file per illusion; each pushes `{ id, title, credit, howto, expect, why, mount(stage, controls) }` onto `ILLUSIONS` and returns a cleanup function from `mount`
  (optional `section`, `lang`, `gated`; see the comment in `core.js`)
- `js/mind/*.js` — models behind the Mind demos
- `test/` — `ninety.test.js` (Девяносто процентов: parsing, scoring), `who.test.js` (Кто начал?: glitches, blame tracing, records),
  `principle.test.js` (Твой принцип: case pairs, rule fitting, challenges). Oracle checks: `oracle.test.js` (assertions), `oracle-bench.js` (simulated players),
  `oracle-real.js` (real people; needs the converted data of Guseva et al. 2023, [osf.io/z8rjx](https://osf.io/z8rjx/), CC BY 4.0).
  The model's population prior was fitted on even-numbered participants; `oracle-real.js` scores odd ones.
- `js/app.js` — section navigation (Visual first; Разум and Слух secondary) and panel; script order in `index.html` sets the order within a section
