# Development log, part 2

- [2026-11-20](#2026-11-20)
- [2026-11-23](#2026-11-23)

Part 2 of the development log. It follows [part 1](DEVLOG1.md) and goes on in [part 3](DEVLOG3.md). The decisions
made in the log are listed in [DECISIONS.md](../DECISIONS.md).

## 2026-11-20

### 07:00:22: the tools installed with `npm ci` only

#### What changed

- **Why.** Rule 33 was added: `npm install` is forbidden, and `npm ci` may be used instead. `npm ci` installs exactly
  the versions `package-lock.json` names and never changes that file.
- **The guides.** `README.md`, under Usage, and the first chapter of `MAINTAINER.md` said to run `npm install`; both
  now say `npm ci`. `checks.yml` already ran `npm ci`, and nothing else in the project ran or named `npm install`.
- **Agents.** `.claude/settings.json` now denies `npm install`, `npm i` and `npm add`, in Bash and in PowerShell, and
  `CLAUDE.md` says so.
- **Tests.** 65, as before; none was added, see Question 1.
- **Checked.** A search of the project for `npm install`, `npm i` and `npm add` finds only Rule 33 itself and this
  log. `npm ci --dry-run` succeeded, so `package-lock.json` matches `package.json`. `check-rules.sh` passed. The
  tests were not run, as no code changed.
- **Documents.** `README.md`, `MAINTAINER.md`, `CLAUDE.md`, `DECISIONS.md`.
- **Rules.** Rule 33 added.

#### Not done

- No script or test checks Rule 33: a guide could say `npm install` again unnoticed. See Question 1.
- No guide says how to change the version of a tool without `npm install`. See Question 2.

#### Questions

1. **A check of Rule 33.** Should `check-rules.sh` fail when a file other than `RULES.md`, `DECISIONS.md` and the log
   names `npm install`? Proposal: yes, as it is a few lines and needs none of the 100 tests.
2. **Changing a tool's version.** `npm ci` cannot bring `package-lock.json` up to date after a version in
   `package.json` changes. Proposal: `npm install --package-lock-only` stays forbidden too, by the rule's words, and
   `MAINTAINER.md` gets the step once a way is chosen; none is needed until a tool is updated.

### 07:04:28: Rule 33 checked by the script, and a way to change a tool's version

#### What changed

- **Answers.** Of the questions of 07:00:22, in
  [the tools installed with `npm ci` only](#070022-the-tools-installed-with-npm-ci-only): `check-rules.sh` checks
  Rule 33 (1); `npm install` is forbidden in every form, and a tool's version is changed without it (2).
- **The check.** `check_npm` in `check-rules.sh` fails on every line of the project that names `npm install`, `npm i`
  or `npm add`, unless the line also names Rule 33, as a line that forbids it does. The log and
  `.claude/settings.json` are not searched: the log cannot be rewritten, and the settings deny those commands.
- **A tool's version.** It is changed in `package.json`, then `npm update --package-lock-only` brings
  `package-lock.json` up to date, then `npm ci` installs. `MAINTAINER.md` says so.
- **Tests.** 65, as before: the check is in `check-rules.sh`, not a test.
- **Checked.** `check-rules.sh` passed. With a line naming `npm i` added to `README.md` it failed and named the line;
  the line was taken out again. In a folder outside the project, with one package: after its version was changed in
  `package.json`, `npm ci` refused, `npm update --package-lock-only` wrote the new version into `package-lock.json`,
  and `npm ci` then succeeded. The tests were not run, as no code of the website changed.
- **Documents.** `MAINTAINER.md`: under Rules for changing the code, Rule 33 and how to change a tool's version.
  `CLAUDE.md`: Rule 33 named. `DECISIONS.md`.

#### Not done

- The way to change a tool's version was not tried on the project itself; no tool's version was changed.
- `npm update --package-lock-only` may also move the packages the tools depend on to newer versions, within what the
  tools allow.
- crapper, dryer and mutator were not run: they do not support shell scripts.

### 07:08:31: a tool's version changed by the tool's name, tried on the project

#### What changed

- **Why.** The section of 07:04:28 left four things not done; they were taken up.
- **A tool's version.** With no version changed, `npm update --package-lock-only` moved two packages the tools depend
  on, `@jridgewell/resolve-uri` from 3.1.2 to 3.1.3 and `brace-expansion` from 5.0.12 to 5.0.13. With the tool
  named, as in `npm update typescript --package-lock-only`, it changed nothing, and after a version was changed only
  that tool and its own packages. `MAINTAINER.md` now gives the command with the tool's name, `npm test` after
  `npm ci`, and `npx playwright install chromium` after a change of Playwright.
- **Tried on the project.** Playwright was changed from 1.65.0 to 1.65.1 in `package.json`;
  `npm update @playwright/test --package-lock-only` changed `@playwright/test`, `playwright` and `playwright-core` in
  `package-lock.json` and nothing else; `npm ci` installed 1.65.1, its browser was fetched, and all 65 tests passed.
  Both files were then put back as they were, as no new version was asked for.
- **Tests.** 65, as before.
- **Checked.** With the versions as before, after `npm ci`, all 65 tests passed: 22 of the unit tests, 39 in the
  browser, 4 of maintainability. `check-rules.sh` passed.
- **Documents.** `MAINTAINER.md`: under Rules for changing the code, how to change a tool's version. `DECISIONS.md`.
- **Replaced.** Of
  [07:04:28](#070428-rule-33-checked-by-the-script-and-a-way-to-change-a-tools-version): `npm update` without the
  tool's name.

#### Not done

- crapper, dryer and mutator cannot read shell scripts: each was run on `check-rules.sh` and found no source files.
  `check_npm` has 8 lines and one condition.
- `npm ci` reports weaknesses of moderate severity in `glob` and `minimatch`, which c8 12.0.0 depends on. See
  Question 1.
- Playwright 1.65.1 and TypeScript 7.0.2 are out; the project stays at 1.65.0 and 6.0.3. See Question 2.

#### Questions

1. **The weaknesses under c8.** npm offers only to go back to c8 9.1.0. c8 runs on the maintainer's computer and in
   the checks, never on the website's server. Proposal: leave it until a c8 without them is out.
2. **Newer tools.** Proposal: Playwright 1.65.1 now, as the tests pass with it; TypeScript 7 as a change of its own.

### 07:18:31: rain in the landing page's background

#### What changed

- **Why.** A background as that of the film The Matrix was asked for on the landing page: green signs trickling down.
- **The rain.** `src/rain.ts`, new, draws it on `<canvas class="rain">`, the first part of `web/index.html`'s body,
  behind everything else. Each column of 16 px has a drop that moves down a row every 60 ms and draws a half-width
  katakana sign there; what was drawn before fades at each step. `landing.ts` starts it, with the intro line's
  words. `--rain` in `web/site.css` is its colour, `#0a7a2f` in light mode and `#00ff41` in dark, at the `opacity`
  of 0.5 of `.rain` in `web/landing.css`. The canvas is hidden from screen readers and takes no clicks.
- **Never behind the text.** No sign is drawn where the header, the logo, a line of text or a button is. With signs
  behind the text, the AA contrast decided at 18:01:50 on 2026-11-17 could not be kept: in dark mode "by default."
  has 4.53 to 1 against the background, so any green behind it brings it under 4.5.
- **The tagline's box.** `.tagline` in `landing.css` is now as wide as its text, at the right as before, so that the
  rain is kept from the text only and not from the whole foot of the page.
- **Reduced motion.** A device set to reduce motion gets no rain, as it gets no turning words.
- **Tests.** 65, as before; none was added, see Question 1.
- **Checked.** All 65 tests passed, and `check-rules.sh`; among them Test 27, the parts of the landing page,
  Test 42, 14 kB, Test 59, no scrolling, and Test 60, every part within the screen. The landing page weighs about
  4.4 kB gzipped, up from 3.4. Measured in Chromium at 1366×768 after 4 seconds: 128,690 pixels of the canvas
  painted, none of them behind the six parts kept dry; with reduced motion, none at all. Screenshots at 1366×768 in
  light and dark mode and at 360×640 show the rain around the text. crapper: `rain` 5.0, `covers` 4.0, `glyph` 1.0,
  `rotate` 6.0. dryer: no repeated code. mutator, on `rain.ts` with the browser tests: 16 of 29 mutants killed.
- **Documents.** `MAINTAINER.md`: `rain.ts` in the table of files and in the diagram, The rain under The pages, and
  the weight of the landing page. `TERMINOLOGY.md`: rain added. `DECISIONS.md`.

#### Not done

- No requirement asks for the rain, so by Rule 25 no test could be written for it, and 13 mutants of `rain.ts`
  survive. See Question 1.
- The rain was looked at in Chromium on Windows only. A device without a font for half-width katakana would show
  empty boxes instead of signs.
- Signs that have faded leave a faint trace, as the canvas rounds the fading off before it reaches nothing.
- The screen sizes were tried in a browser on a desktop, not on a real phone or tablet.

#### Questions

1. **A requirement for the rain.** Requirement 2 lists the landing page's parts, and the rain is not among them.
   Proposal: a requirement is added, such as "The landing page's background will show green signs falling, never
   behind its text", and then two tests: the rain is painted, and nothing of it is behind the parts.
2. **Strength.** The rain is at half strength, and bolder in dark mode than in light. Proposal: keep it; one number,
   the `opacity` of `.rain`, makes it fainter or bolder.

### 07:27:23: rain twice as big and twice as slow

#### What changed

- **Why.** The rain was asked to be twice as slow and twice as big.
- **The rain.** In `src/rain.ts`, `cell` is 32, up from 16, so each sign and each column is twice as wide and
  high, and `stepMs` is 120, up from 60, so a drop moves down a row half as often. Nothing else changed.
- **How it was read.** Twice as slow was read as half as many steps a second. As a row is now twice as high, a drop
  still falls as many pixels a second as before, 267. See Question 1.
- **Tests.** 65, as before.
- **Checked.** All 65 tests passed, and `check-rules.sh`.
- **Documents.** `MAINTAINER.md`: the two numbers under The rain. `DECISIONS.md`.

#### Not done

- The rain was not looked at in a browser after the change; only the tests ran, and none of them tests the rain.
- crapper, dryer and mutator were not run again: two numbers changed, and no function.
- The questions of 07:18:31 are still open.

#### Questions

1. **How slow.** Should a drop also fall half as many pixels a second? Then `stepMs` would be 240, four steps a
   second, which looks more jerky. Proposal: keep 120 unless the rain still looks too fast.

### 07:37:03: rain as in Rezmason/matrix: still signs lit by falling light

#### What changed

- **Why.** The rain was found to look wrong, and github.com/Rezmason/matrix was given as the correct one. There the
  signs do not move: they stand in a grid, and waves of light fall down the columns.
- **The rain.** `src/rain.ts` was written anew after the reference's `rainPass.raindrop.frag.glsl` and
  `rainPass.symbol.frag.glsl`. `columns` makes the grid: every column has a start and a speed of its own, between
  half and the whole of `fallSpeed`, and every square of `cell`, 32 px, a sign. `light` is the reference's wave, a
  sawtooth bent by `wobble`, brightest at its lower end. `level` is how strongly a sign is drawn: the reference's
  contrast 1.1 and brightness -0.5, so less than half of a wave is seen, and in full for the tip, the lowest sign
  of a wave. `cycle` turns each sign into another about every 0.55 seconds, as the reference's `cycleSpeed` of 0.03
  a frame does. The whole canvas is drawn anew at every frame of the browser, instead of every 120 ms.
- **The signs.** The 46 plain katakana, the ten digits, and Z : . = * + - < >, drawn mirrored, as the reference's
  font has them.
- **The tip.** `--rain-tip` in `web/site.css`, new: `hsl(87 100% 73%)` in dark mode, the reference's colour, and
  `#032b10` in light mode, where a pale tip would not be seen.
- **Size and speed.** `cell` stays 32, twice the reference's signs on a desktop screen, and `rowStep` is 0.02,
  twice the reference's, so a wave is as long on the screen as there. `fallSpeed` is 0.15, half the reference's
  0.3: the light falls 120 to 240 pixels a second. Both keep what was asked at 07:27:23. See Question 1.
- **Answers.** Of the question of 07:27:23, in
  [rain twice as big and twice as slow](#072723-rain-twice-as-big-and-twice-as-slow): steps no longer exist, so
  the question of how often is gone; how fast is Question 1 below.
- **Replaced.** Of [07:27:23](#072723-rain-twice-as-big-and-twice-as-slow): a drop that moves down a row every
  120 ms. Of [07:18:31](#071831-rain-in-the-landing-pages-background): signs that trickle down and fade.
- **Tests.** 65, as before.
- **Checked.** All 65 tests passed, and `check-rules.sh`. Screenshots in Chromium after 3 seconds, at 1366×768 in
  dark and light mode and at 360×640, show columns of mirrored signs with a bright tip at the lower end and a tail
  fading upwards, none behind the text, the logo or the buttons, and no error in the page. The landing page weighs
  about 5.1 kB gzipped, up from 4.4. crapper: `rain` 4.0, `covers` 4.0, the other functions of `rain.ts` below
  that. dryer: no repeated code.
- **Documents.** `MAINTAINER.md`: The rain, written anew, and the weight of the landing page. `TERMINOLOGY.md`:
  rain. `README.md`: the reference under Acknowledgements. `DECISIONS.md`.

#### Not done

- No bloom, the glow around the signs in the reference, and not its font: both need WebGL and files that would not
  fit in Rule 28's 14 kB. The signs are the device's own katakana.
- The reference's colours go from black to green by brightness; here a sign is `--rain` drawn more or less
  strongly, at the `opacity` of 0.5 of `.rain`, so the rain is fainter than the reference.
- The rain was seen in still screenshots only, not in motion.
- mutator was not run: no test may be written for the rain yet, see the questions of 07:18:31, still open.
- The screen sizes were tried in a browser on a desktop, not on a real phone or tablet.

#### Questions

1. **Size and speed.** The reference has signs of about 17 px on a desktop screen and light falling twice as fast.
   Should the rain have the reference's own size and speed, or stay twice as big and twice as slow? Proposal: stay;
   `cell` with `rowStep`, and `fallSpeed`, change it.
2. **Strength.** Should the rain be as bold as the reference, with `opacity` 1 in dark mode? Proposal: keep 0.5, as
   the rain lies behind a page that must be read.

### 11:29:48: rain with the reference's glyphs, colours and glow

#### What changed

- **Why.** Beside a picture of the reference, the rain was found to look wrong: thin signs in the device's own
  font, in one green, without glow. It was asked to look as the reference does.
- **The glyphs.** `web/glyphs.svg`, new, is the glyph sheet: the reference's 57 glyphs as one path, in one column,
  already mirrored. 50 are built from the reference's `svg sources/texture_simplified.svg`. Seven, among them the
  asterisk, the plus and the Z, are traced from its texture, `assets/matrixcode_msdf.png`: the reference draws
  from the texture, and there the two differ. The sheet's `<desc>` holds the reference's copyright and licence.
- **The grid.** A sign is a square of `minCell`, 24 px, the reference's size on a screen 1920 px wide. A screen
  with a longer side gets bigger signs, at most `maxColumns`, 80, along it; a smaller screen gets fewer signs.
- **The light.** `fallSpeed` is 0.3 and `rowStep` 0.01, the reference's own. `hue` turns a sign's light into one
  of 24 levels, with the reference's contrast and brightness; the tip of a wave is level 25.
- **Three coats.** `paint` lays the rain from the cores of the signs, their rims, which are the glyphs drawn
  bolder and fainter, and the glow. A coat's look, in `signLooks` and `glowLook`, gives every level a colour and a
  strength, between stops. Together they follow the reference's palette: dark green at the faint levels, the
  reference's green at three quarters, pale green at the top, and tips in pale yellow.
- **The colours.** Seven properties in `web/site.css`, once for each mode: `--rain-dim`, `--rain-rim`, `--rain`,
  `--rain-bright`, `--rain-tip`, `--rain-glow` and `--rain-tip-glow`. `rain.ts` reads them and mixes each level's
  colour itself, so they must be written as `#rrggbb`. In dark mode they are the reference's. Light mode, which
  the reference does not have, is green ink that darkens with the level, with a soft green glow.
- **The glow** stands for the reference's bloom. The glow coat is drawn small, `glowPitch`, 7, pixels a sign, and
  stretched over the screen; `halo` adds four layers, each half the size of the one before, as strongly as
  `glowShares` says. `cutFaint` first takes what is faint out of each layer, as the reference's high-pass does,
  so only bright signs glow, and the glow ends close to them, as the reference's dither makes it.
- **Sharpness.** The canvas has `sharpness`, 0.75, of the screen's pixels each way, as the reference has, and at
  most `maxPitch`, 27, a sign.
- **Drawing fast.** Each coat keeps the shapes of all lit signs; `stamp` changes a sign there only when its glyph
  changes. `render` colours them with a picture of one pixel a sign. Nothing is read back from a canvas.
- **Slow devices.** The rain is drawn at every frame of the browser, at most every `frameMs`, 15 ms. Where drawing
  is slow, frames are left out until drawing takes at most `maxLoad`, a quarter, of the time, as measured over
  about `costFrames`, 8, frames.
- **Near the text.** Within `reach`, 3, signs of the header, the logo, a line of text or a button, the rain fades
  and has no tips; behind them nothing is drawn, as before.
- **Strength.** `.rain` in `web/landing.css` has no `opacity` any more: the rain is as strong as the reference.
- **Tests.** 65, as before. Tests 36 and 37 move the clock with `fastForward` instead of `runFor`. `runFor` ran
  every frame of the rain, about 160 at 25 ms each where the tests run, so each of the two tests took 4 seconds,
  and the fade of 0.4 seconds that Test 37 looks for could be over before the clock came back: Test 37 failed
  once, in a run with coverage. `fastForward` fires each timer once. Their lines and purposes are as before.
- **Checked.** All 65 tests passed, the browser tests in 16 seconds, down from 27. Tests 36 and 37 passed 40 times
  in a row; with the fade taken out of `landing.css` on purpose both failed, and the fade was put back. The
  landing page weighs 11.5 kB gzipped, up from 5.1: the glyph sheet 4.6, of which the licence 0.8, and `rain.js`
  3.3. crapper: `mix` 7.4, `paint` 6.1, `halo` and `dress` 4.1, the rest of `rain.ts` 4.0 or less, `rotate` 6.0.
  dryer: no repeated code. mutator, on `landing.ts` with the browser tests: 6 of 7 mutants killed. How the look
  was checked is under the next heading. `check-rules.sh` fails Rule 14 only, see Not done.
- **Answers.** Of the questions of
  [07:37:03](#073703-rain-as-in-rezmasonmatrix-still-signs-lit-by-falling-light): the rain was asked to look as a
  picture of the reference, which has the reference's own size and speed (1) and its full strength (2). Of the
  questions of [07:18:31](#071831-rain-in-the-landing-pages-background): the same for strength (2); a requirement
  for the rain (1) is still open, see Question 1.
- **Replaced.** Of [07:37:03](#073703-rain-as-in-rezmasonmatrix-still-signs-lit-by-falling-light): signs of 32 px
  at half the reference's speed; no bloom and the device's own katakana; one green, `--rain`, drawn more or less
  strongly. Of [07:18:31](#071831-rain-in-the-landing-pages-background): the rain at half strength.
- **Documents.** `MAINTAINER.md`: the rain, written anew as six points, `glyphs.svg` in the table of files and in
  the diagram, and the weight of the landing page. `TERMINOLOGY.md`: glyph, sign, reference, glyph sheet, tip,
  level, glow and coat added. `README.md`: what is taken from the reference, under Acknowledgements.
  `DECISIONS.md`. `TESTS.md` did not change.

#### How the look was compared with the reference

- **The reference** was cloned and run on the same machine, in headless Chromium at 1920×900, beside the landing
  page on a black background.
- **Glyphs.** Each glyph of the sheet was drawn at the reference's size over the reference's own drawing of it.
  The pixels where the two differ number at most 4.9 % of the glyph's own pixels, 1.3 % at the median; before
  the seven were traced from the texture, up to 37 %.
- **One frozen frame.** The reference was stopped, and one frame saved with and without bloom. The page's code
  drew the same signs at the same levels. The colours by level, from the gaps between signs to their cores, were
  set from this frame. The levels read from it were found to be 8 to 15 % too bright, so how much glow there is
  was set from moving frames.
- **Moving frames.** 36 frames of each, 2.6 seconds apart, counted at the sides of the screen, where the page has
  no text. Mean colour: reference (13.3, 33.1, 8.7), page (13.3, 32.5, 8.4), of 255. Pixels by brightness, in ten
  classes: within 0.6 percentage points in each. Signs by their brightest pixels, in ten classes: within 1.4
  points in each. Dark signs: 38.6 % and 38.0 %. Tips in a frame: 14.4 and 15.3 of some 1150 signs.
- **Glow.** Beside bright signs with nothing lit to their right, the green at 0 to 6, 6 to 12 and 12 to 18 px
  from the sign: reference 13.4, 3.1 and 0.9; page 11.2, 3.1 and 1.0. Beside such tips: 12.3, 2.4 and 0.6; page
  12.7, 1.9 and 0.3.
- **Speed.** With a graphics card: 60 frames a second at 1920×1080, at 3840×2160 and on a phone's screen, with
  1.4 ms of script a frame. Without one, at 1920×1080, the page's main thread was busy all the time; with frames
  left out, 61 % of it.
- **By eye.** Screenshots at 1900×898 beside the picture that was given, in dark and light mode, and at the size
  of a phone and of a tablet.

#### Not done

- The rain is not the reference to the pixel. Known to differ: the reference's film grain is left out; its bloom
  also makes a sign paler where many bright signs stand together, while here a sign's colour follows its level
  only; the glow in the first 6 px beside a bright sign is about a sixth weaker; in all, the page gives about 2 %
  less light.
- In dark mode the rain lies on `--bg`, `#141517`, not on the reference's black. See Question 2.
- No test looks at the rain: by Rule 25 none may be written until a requirement asks for it, see Question 1. So
  mutator was not run on `rain.ts`, where every mutant would survive. On `landing.ts` one mutant survives: with
  it the word turns at the end of another transition of the same length, which no requirement tells apart.
- `check-rules.sh` fails Rule 14: the main folder holds 10 files. Two of them are the pictures `reference.png`
  and `current.png`, given for the comparison and not part of the project. See Question 6.
- Found on the way, and left as it was: the main folder has a ninth file in Git, the design
  `Carl Nordenbrink — Software Engineer.html`. `check-rules.sh` does not count it, as Git writes a name with a
  character outside ASCII in quotes, and the script then finds no such file. See Question 8.
- The rain was seen in Chromium on Windows only: not in Firefox or Safari, and not on a real phone or tablet.
- Light mode was judged from screenshots only; it has no reference to be measured against.

#### Questions

1. **A requirement for the rain**, open since 07:18:31. Proposal: "The landing page's background will show green
   signs lit by falling light, never behind its text", and then three tests: the rain is painted, nothing of it
   is behind the parts, and a device set to reduce motion gets none.
2. **The background.** The reference's rain is on black; the landing page's dark background is `#141517`, as on
   the other pages. Proposal: keep the website's background. `--bg` in `site.css` would change it on every page,
   a rule for `.landing` in `landing.css` on the landing page only.
3. **Light mode.** The reference has none. Proposal: keep the green ink; its seven colours are in `site.css`.
4. **Film grain.** Proposal: leave it out; it would need every pixel of the canvas changed at every frame.
5. **Size.** Signs are 24 px on every screen, so a phone shows 17 columns, where the reference squeezes 80 into
   any width. Proposal: keep, so that the signs can be read on every device; `minCell` and `maxColumns` change it.
6. **The two pictures in the main folder.** Should `reference.png` and `current.png` be deleted? Proposal: yes,
   by hand, before the change is committed; then `check-rules.sh` passes.
7. **The licence in the glyph sheet** weighs 0.8 kB of Rule 28's 14, of which the landing page now takes 11.5.
   Proposal: keep it there, so that the notice goes wherever the glyphs go. A file in `documentation/` would
   weigh nothing on the page.
8. **The design in the main folder.** With `Carl Nordenbrink — Software Engineer.html` the main folder has 9
   files, one more than Rule 14 allows, and the script misses it. Proposal: move or delete the design, and let
   `files` in `check-rules.sh` ask Git for names as they are, with `-c core.quotepath=false`.

### 11:41:19: compliance with RULES.md and REQUIREMENTS.md after the rain's change

#### What changed

- **Why.** The rain's change touched code, tests and documents, so every rule and requirement was checked again:
  by `check-rules.sh`, by the tests, and by reading.
- **Documents.** `TERMINOLOGY.md`: the reference is no longer called a web page, as a page is a page of the
  website. `DECISIONS.md`: why canvas 2D, with the weight of the reference's texture. Nothing else needed mending.
- **Tests.** 65, all passed. Their purposes name Requirements 1 to 14 and Rules 3, 5, 10, 11, 28, 29, 30, 31 and
  32; none looks at the rain.
- **Checked.** `check-rules.sh`: Rules 12, 13, 15, 16 to 22 and 33 hold, and `TESTS.md` matches the tests; Rule 14
  fails. By reading: no commit was made (Rule 0); `REQUIREMENTS.md` and `RULES.md` were not changed (Rule 2); the
  section before names nobody (Rule 17); each of its decisions is in `DECISIONS.md` with a link that leads to it
  (Rule 23); no test was added (Rule 25); `rain.ts` fits the rain again when the mode changes (Rule 31).

#### Not done

- Rule 14: the main folder holds 11 files, three more than allowed: the two pictures and the design, Questions 6
  and 8 of the section before.
- Rule 1: no requirement asks for the rain, Question 1 of the section before.
- Requirements 3, 4, 5 and 8 are met as the design lays the pages out, not as they are worded, as was decided on
  2026-11-17 at 17:53:32 and 19:05:30; they wait to be worded again.
- `.github/SECURITY.md` still holds the placeholder for whom to tell of a vulnerability.

### 14:28:15: black behind the rain in dark mode

#### What changed

- **Why.** The rain lay on the website's dark grey, `#141517`, which was its most visible difference from the
  reference. It was asked to lie on black, to match the reference better.
- **The background.** In dark mode the landing page's `--bg` is `#000000`: `.landing` in `web/landing.css` sets it
  again under `@media (prefers-color-scheme: dark)`. The portfolio and contact pages keep `#141517`, and light
  mode is as it was. `rain.ts` and the rain's colours did not change: they were set against black.
- **Tests.** 65, as before. None was added, as no requirement or rule asks for this colour (Rule 25). Test 61
  still finds a light and a dark background on each page.
- **Checked.** All 65 tests passed. In Chromium the body's background was read on each page in both modes: black
  on the landing page in dark mode, `rgb(20, 21, 23)` on the other two, and `rgb(243, 244, 246)` on all three in
  light mode. Against black the landing page's texts have more contrast than they had: the header, the intro line
  and Contact 17.3 to 1, Portfolio 8.5, the tagline 6.6, "by default." and the logo 5.2. 36 frames of the page on
  its own background, beside the reference's 36: mean colour (14.0, 33.9, 8.9) of 255, the reference's (13.3,
  33.1, 8.7); pixels by brightness, in ten classes, within 0.9 percentage points in each. A screenshot was looked
  at beside the picture of the reference.
- **The log.** Part 1 held 991 lines, so the day moved whole into a second part, `DEVLOG2.md` (Rules 18 and 22),
  and the 22 links of `DECISIONS.md` to its sections now lead there. The moved text was compared with what left
  part 1: the same, line for line.
- **Answers.** Of the questions of [11:29:48](#112948-rain-with-the-references-glyphs-colours-and-glow): the
  background (2) is black, on the landing page.
- **Replaced.** Of [11:29:48](#112948-rain-with-the-references-glyphs-colours-and-glow): the rain on the website's
  own dark background.
- **Documents.** `MAINTAINER.md`: the colours, the table of files, and how to change the rain. `DECISIONS.md`.
  `DEVLOG2.md`, new, and the first lines and the list of days of `DEVLOG1.md`.

#### Not done

- crapper, dryer and mutator were not run: they do not read CSS, and no TypeScript changed.
- `check-rules.sh` still fails Rule 14: the main folder holds 11 files, `reference.png` and `current.png` now in
  Git with the rest.
- The black background was seen in Chromium only, as the rain before it.

#### Questions

1. **The other pages.** Black was asked for so that the rain matches the reference, so only the landing page
   changed: in dark mode its background now differs from that of the portfolio and contact pages. Should they be
   black as well? Proposal: keep them as the design has them. To change them, set `--bg` to `#000000` in the dark
   part of `web/site.css` and take the rule out of `web/landing.css`.
2. **Earlier questions.** Questions 1 and 3 to 8 of
   [11:29:48](#112948-rain-with-the-references-glyphs-colours-and-glow) are still open.

### 14:36:37: rain a fifth slower and slightly fainter than the reference

#### What changed

- **Why.** The rain was asked to be a bit slower, and its glyphs slightly less bright.
- **Speed.** `fallSpeed` in `src/rain.ts` is 0.24, down from the reference's 0.3: the light falls a fifth slower.
  How often a sign turns into another glyph, `cycleSpeed`, did not change.
- **Strength.** `.rain` in `web/landing.css` has an `opacity` of 0.85, so the signs and their glow are drawn at
  85 % of their strength in both modes: less bright on black, paler on the light background.
- **How it was read.** "A bit" and "slightly" were read as a fifth and as 15 %: enough to be seen, and still the
  reference's look. See Questions 1 and 2.
- **Tests.** 65, as before; none looks at the rain (Rule 25).
- **Checked.** All 65 tests passed. In Chromium, in dark mode, the brightest pixel of a screenshot went from (253,
  255, 216) to (214, 216, 183), and the green that one lit pixel in a hundred exceeds from 249 to 211: both 0.85
  of what they were. The tips of the waves were followed over frames 0.4 seconds apart: at the median they fell
  422 and 400 px a second in two runs of 230 tips each, where 490 was measured before the change, in 153 tips.
  Screenshots were looked at in both modes.
- **Replaced.** Of [11:29:48](#112948-rain-with-the-references-glyphs-colours-and-glow): the reference's own
  speed, and its full strength.
- **Documents.** `MAINTAINER.md`: how to change the rain, with the two numbers. `DECISIONS.md`.

#### Not done

- crapper, dryer and mutator were not run again: one number changed in `rain.ts`, and no function.
- The fall measured 14 and 18 % slower in the two runs, where the number in the code is 20 % smaller; the runs
  differ that much between themselves.
- Seen in Chromium only. `check-rules.sh` still fails Rule 14, as before.

#### Questions

1. **How much slower.** Is a fifth right? `fallSpeed` in `src/rain.ts` sets it: 0.3 is the reference's, and a
   smaller number is slower. Should a sign also turn into another glyph less often? That is `cycleSpeed`, 1.8
   times a second. Proposal: keep both.
2. **How much fainter.** Is 0.85 right? The `opacity` of `.rain` in `web/landing.css` sets it, for both modes.
   Proposal: keep.
3. **Earlier questions.** Question 1 of [14:28:15](#142815-black-behind-the-rain-in-dark-mode), the other pages'
   background, and Questions 1 and 3 to 8 of
   [11:29:48](#112948-rain-with-the-references-glyphs-colours-and-glow) are still open.

### 17:41:49: a plan for going live, in DEPLOYMENT.md

#### What changed

- **Why.** A plan and steps were asked for, for putting the website at nordenbrink.fi.
- **`documentation/DEPLOYMENT.md`**, new: where things stand, the target, the work left in the code, the steps to
  set the Raspberry Pi up once, to go live, to check and to go back, and seven open questions. No code changed.
- **What it rests on.** nordenbrink.fi was read: static pages served by nginx on a Raspberry Pi with Linux, behind
  the tunnel, with more pages than this project has. repo-kloc-counter was read: a web page in JavaScript that
  counts one total of lines for a repository through GitHub's API. Nothing was run on the Pi.
- **Answers given while it was written.** The server refreshes the catalogue itself once a day; KLOC come from
  repo-kloc-counter, changed where it must be; framework and technology tags come from each repository's topics;
  a commit on `master` goes live through a runner on the Pi; the current contact backend stays; the old pages are
  not deleted and not linked, and the new page wins where an address is in both.
- **Tests.** 65, as before; none ran, as only documents changed.
- **Documents.** `MAINTAINER.md`: the table of files. `TERMINOLOGY.md`: tunnel and runner. `DECISIONS.md`.

#### Not done

- None of the plan is built: the contact page on the current backend, the daily catalogue, the changes to
  repo-kloc-counter, the deploy job.
- No step was tried on the Pi; its system, its nginx configuration and its contact backend are not known here.

#### Questions

1. **The plan's own questions** are in `DEPLOYMENT.md`, under Open questions: the contact backend's address and
   fields, how repo-kloc-counter enters a project of TypeScript only, a requirement for the daily refresh, Rule 14
   in `server/`, archived repositories, the old `/projects/`, and the Pi itself.

### 17:52:12: server/ exempt from Rule 14, and the plan with the contact server known

#### What changed

- **Rules.** Rule 14 does not apply to `server/` any more: the change to `RULES.md` was asked for. `exempt_folders`
  in `check-rules.sh` names `server` too, and `MAINTAINER.md` says so under the rules for changing the code.
- **The contact server** was read in the old website's repository: `contact-server/server.js`, on the Pi in
  `/opt/contact-server/` as the service `contact-server`, on `127.0.0.1:3000`, reached through nginx's
  `location /api/`. It takes what the new form sends, at the same address, but refuses a message without an email
  address. `DEPLOYMENT.md` now says so, gives the new server port 3001, and narrows nginx's rule to `/api/contact`.
- **The deploy job** in the plan fetches with the token of the run, as the job `checks` does, so it works while
  the repository is private; the first release fetches the code, and the service starts with it.
- **Answers.** Of the questions of `DEPLOYMENT.md` at
  [17:41:49](#174149-a-plan-for-going-live-in-deploymentmd): repo-kloc-counter stays its own project beside this
  one (2); a requirement was drafted in the plan, to be put into `REQUIREMENTS.md` by hand (3); `server/` is exempt
  (4); archived repositories are shown (5); the old `/projects/` is left (6); the repository is private until all
  works (8).
- **Tests.** 65, as before; none ran, as no code of the website changed. `check-rules.sh` was run.
- **Documents.** `DEPLOYMENT.md`, `RULES.md`, `MAINTAINER.md`, `DECISIONS.md`.

#### Not done

- Nothing of the plan is built, and nothing was tried on the Pi.

#### Questions

1. **The email address.** Should the new contact page ask for it, as the contact server does? Proposal: yes.
2. **The requirement.** The draft in `DEPLOYMENT.md` waits to be put into `REQUIREMENTS.md`.

### 17:57:17: the plan changes the contact server to take a message without an email address

#### What changed

- **Answers.** Of the questions of
  [17:52:12](#175212-server-exempt-from-rule-14-and-the-plan-with-the-contact-server-known): the new page keeps
  the email address optional, and the contact server is changed to take a message without one, as it cannot tell
  a real address from a made-up one (1). The old website's pages are left where they are: the landing page at `/`,
  the two other pages one folder down, each with its own `index.html`, as nginx serves a page today.
- **`DEPLOYMENT.md`** has the three changes to `server.js` of the contact server, how to try them, and one open
  question fewer. No code changed, here or in the contact server.
- **Tests.** 65, as before; none ran.
- **Documents.** `DEPLOYMENT.md`, `DECISIONS.md`.

#### Not done

- The contact server is not changed yet; the plan says how.

### 17:59:32: the open questions, gathered to be taken up later

#### What changed

- **Why.** The work is paused; every question still open was asked to be listed in one place.
- **Nothing else changed.** The questions below are those of today's sections, restated, and links to the older ones.

#### Questions

Going live:

1. **A requirement for the daily refresh.** The draft, number 15, is in `DEPLOYMENT.md` under "The catalogue,
   refreshed once a day". Is it put into `REQUIREMENTS.md`, or worded otherwise? Without it Rule 25 allows no test.
2. **The Pi.** What do `uname -m` and `node --version` print there? `aarch64` and `v26` or more are needed.

The rain:

3. **A requirement for the rain.** Proposal: "The landing page's background will show green signs lit by falling
   light, never behind its text", and then three tests: it is painted, never behind text, none with reduced motion.
4. **Speed.** A fifth slower than the reference, `fallSpeed` 0.24. Right? Should signs turn into other glyphs less
   often too, `cycleSpeed` 1.8? Proposal: keep both.
5. **Strength.** `opacity` 0.85 on `.rain`. Right? Proposal: keep.
6. **Light mode.** Green ink with a soft glow, which the reference does not have. Proposal: keep.
7. **Film grain.** The reference has it, the rain does not. Proposal: leave it out.
8. **Size.** Signs of 24 px on every screen, 17 columns on a phone. Proposal: keep.
9. **The other pages' background.** Only the landing page is black in dark mode; the portfolio and contact pages
   keep `#141517`. Proposal: keep.
10. **The licence in the glyph sheet** weighs 0.8 kB of Rule 28's 14. Proposal: keep it there.

The repository:

11. **`reference.png` and `current.png`** are in Git, in the main folder, which Rule 14 does not allow: 11 files
    for 8. Proposal: delete both.
12. **`Carl Nordenbrink — Software Engineer.html`** is a ninth file there without them. Proposal: move or delete it.
13. **`check-rules.sh`** does not count that file, as Git writes its name in quotes. Proposal: mend `files` in it.
14. **The Acknowledgements of `README.md`.** Is the line on what the development was accelerated with still right?
15. **`.github/SECURITY.md`** holds the placeholder for whom to tell of a vulnerability. Which address?

Older, in part 1, not answered since:

16. **Colours not in the file**, and **small shares**: Questions 1 and 2 of
    [20:56:39](DEVLOG1.md#205639-public-repositories-only-and-githubs-language-colours).
17. **GitHub's page is not an API**: Question 1 of
    [20:25:12](DEVLOG1.md#202512-the-commit-graph-read-from-githubs-own-page-without-a-token).
18. **Requirement 8's wording, commits or contributions, the fields' names, the charts' colours**: Questions 1, 2,
    4 and 5 of
    [19:05:30](DEVLOG1.md#190530-the-contact-and-portfolio-pages-as-the-design-with-githubs-graph), and the
    earlier ones its Question 6 lists.

## 2026-11-23

### 19:59:12: the catalogue read from GitHub, the landing page always dark, the code graph and the email picture

#### What changed

- **Why.** Five changes were asked for: the projects in Browse kept in step with the account's public repositories
  by themselves, without forks and without Junction2026_Sargas (1); the landing page looking the same whatever
  mode the device prefers, the rain on black (2); the portfolio page's link to GitHub outside the tabs, where the
  contact page has LinkedIn's (3); the picture of code per day of the account's profile in Overview (4); a message
  box that can be made taller, the size it starts at its least and the screen its most, and the email address as
  a picture, so that it is not gathered as easily (5).
- **The catalogue (1)** is made by the server, as `DEPLOYMENT.md` planned. `server/sync.ts` reads the account's
  repositories from GitHub's API once a day, without a token, and leaves out forks and the names in `hidden` of
  `server/github.json`, the settings, which names Junction2026_Sargas. Name, description, address and last push
  are GitHub's; framework and technology tags are the repository's topics that the settings spell; the lines are
  counted by repo-kloc-counter, loaded from the folder `KLOC_COUNTER` names, and only again after a push. The
  catalogue is served at `/api/catalogue`, where the page now asks, and kept over a restart in the file
  `CATALOGUE_FILE` names. `web/portfolio/projects.json` is gone; its account, colours and four topic spellings
  moved to the settings. A language without a colour is drawn in the muted grey and no longer refused.
- **The counter gives one total** for a repository. Until it counts each language, the total is put under the
  repository's main language; the server already takes lines by language when the counter gives them.
- **The landing page (2)** links the dark colours, now in `web/dark.css`, whatever the device prefers, and says
  `color-scheme: dark`; the other two pages link the same file for dark mode only. The rain's seven colours moved
  to `web/landing.css`, and its set for light mode was removed. This answers Question 6 of
  [2026-11-20 17:59:32](#175932-the-open-questions-gathered-to-be-taken-up-later): the rain has no light mode.
- **The link to GitHub (3)** moved from the foot of Overview to the portfolio page's bottom bar. Measured at five
  screen sizes, it is where LinkedIn's is on the contact page, to the pixel.
- **The code graph (4)** is the profile's `profile-card-dark.svg`. The server fetches it from the address in the
  settings, at most once an hour, and serves it at `/api/code-graph` as a picture that may run no script; Overview
  shows it under the commit graph. The page does not load it from GitHub, which its Content-Security-Policy forbids.
- **The message box (5)** is sized in `web/contact/contact.css` alone: it starts at 8rem, cannot be dragged
  shorter, and stops where the send button would leave the screen.
- **The email picture (5)**, `web/contact/email.png`, replaces the address written as a link. `npm run email-image`
  draws it from the contact page itself, in the page's font; in dark mode it is turned to the text's colour. Its
  alt text says the address in words. No file of the project has the address as text.
- **Served at once.** `hourly` in `server/github.ts` now serves what the server has and asks GitHub again behind
  the answer, for the catalogue and both graphs; a visitor waits only when the server has nothing yet.
- **Names.** Rule 15 allows no second `catalogue.ts` or `settings.json`, so the new files are `server/sync.ts` and
  `server/github.json`. The checks of outside JSON, shared by the pages and the server, are in `src/fields.ts`.
- **Tests.** 75, from 65. New: 23 to 28 (the catalogue from GitHub, daily, counted after a push, kept over a
  restart, lines from the counter; the code graph served), 33 to 35 (the message box's least and most, the email
  picture) and 67 (the code graph in Overview). Changed: 70 has the link to GitHub among the portfolio page's
  parts, 71 expects the landing page alone not to change with the mode, 72 reads the settings, 73 allows PNG. The
  old 23 to 26 are 29 to 32, 27 to 57 are 36 to 66, and 58 to 65 are 68 to 75.
- **Rule 25.** No requirement words these changes yet; each new test names the requirement its change adds to,
  8, 13 or 14, or the rule it enforces. See Question 2.
- **Checked.** All 75 tests pass. Each new or changed test was seen to fail with the code broken; Test 71 then
  passed with the landing page following the device, as it compared the background only, and now compares the
  text's colour too. The real catalogue was read once from GitHub with the counter: 13 projects in 34 seconds,
  and after a restart on the kept file, at once and without a request. The landing page was pictured in light
  and dark mode with reduced motion: the same, byte for byte. The pages were looked at in both modes. The
  landing page weighs 11.5 kB.
- **The tools of ub-mode.** crapper: 143 functions, the highest score 8.1, none at 10 or more. dryer, at 0.8: one
  pair, the checks of a date and of a time, now one function, `matching`; then none. mutator, on the five changed
  files of the server and of the checks, against the unit tests: 67 of 101 changes were noticed. It showed that
  the test of the restart counted the requests to GitHub too early, and that the data of three more could not
  show a mistake: a clock at zero, two pushes at one time, no repository without a language. All four were
  mended. Of the 34 left, most swap `??` for `||` where both give the same, 8 change the number in an error's
  text, and the rest are in the handling of malformed answers, the limit of a message's size and the reading
  past 100 repositories; see Not done.
- **Documents.** `TESTS.md`, `MAINTAINER.md`, whose first chapter now adds a project on GitHub, `TERMINOLOGY.md`,
  `DEPLOYMENT.md`, `DECISIONS.md`, `server/.env.example`.
- **Rules.** `check-rules.sh` passes but for Rule 14 in the main folder, as before: Questions 11 and 12 of
  [2026-11-20 17:59:32](#175932-the-open-questions-gathered-to-be-taken-up-later).

#### Not done

- **Lines for each language**: repo-kloc-counter is another project and was not changed. A project's lines are
  all under one language, so the pie chart and the language tags show each project's main language only.
- **Topics.** No repository has topics, so no project has a framework or technology tag, and the Filters popup
  lists languages only. The tags Node.js, npm, CMake and .NET of the old catalogue are not shown until the
  repositories have the topics `nodejs`, `npm`, `cmake` and `dotnet`.
- **`REQUIREMENTS.md` and `RULES.md`** were not changed. See Questions 2 and 3.
- **Seen in Chromium only**, and the code graph and the real catalogue on one desktop screen only.
- **More than 100 repositories** are read page by page, which no test tries, and no test gives the server
  malformed answers from GitHub: mutator's survivors there were left, as no requirement asks for those tests.
- **A first start without the kept file** makes the first visitor to the portfolio page wait about half a minute.
- **The code graph is not drawn anew for light mode**: the profile's picture is dark.
- **Rule 14 in the main folder** is still broken by `reference.png`, `current.png` and the saved HTML page.

#### Questions

1. **The profile's own repository is listed as a project**, with 0.0 KLOC and "Config files for my GitHub
   profile.", as it is public and not a fork. Proposal: add its name to `hidden` in `server/github.json`.
2. **Requirements.** Is the draft Requirement 15 in `DEPLOYMENT.md` put into `REQUIREMENTS.md`, and are 8 and 14
   worded again for the message box, the email picture and the code graph? Until then the new tests stand on the
   reading that what was asked for is tested under the requirement it adds to. Proposal: yes to both.
3. **Rule 31** says the page decides between dark and light mode by itself; the landing page no longer does.
   Proposal: word it as "every page but the landing page, which is always dark".
4. **Lines for each language.** Is repo-kloc-counter changed as `DEPLOYMENT.md` says, under Changes to
   repo-kloc-counter? Proposal: yes, before going live; until then the pie chart is of main languages.
5. **Descriptions** are now GitHub's, word for word, and those written for the old catalogue are gone. Proposal:
   keep, and edit a description on GitHub where it reads badly.
6. **The email picture has no link**, so the address cannot be clicked or copied, and a screen reader hears it
   spelled in words. Proposal: keep; the contact form is the way to write.
7. **The code graph is dark in light mode.** Proposal: keep, as the card has its own dark frame; or have the
   profile's job draw a light one too, which the page could then choose by mode.
8. **Question 9 of 2026-11-20 17:59:32**, the other pages' dark background, stays open; nothing changed there.

### 20:21:29: tags from the languages, the counter used as it is, and Rule 31 reworded

#### What changed

- **Why.** The eight questions of the section before this one, 19:59:12, were answered. The numbers in brackets
  below are theirs.
- **The profile's repository (1)** is hidden: its name was added to `hidden` in `server/github.json`. The
  portfolio page lists 12 projects.
- **Tags (2).** The repositories will get no topics, so topics are no longer read: `frameworks` and `technologies`
  left the settings and `server/sync.ts`. A project's only tag is the main language GitHub names for it. The page
  can still search and filter by a framework or technology, as Requirement 10 says, but no project has one. The
  draft of Requirement 15 in `DEPLOYMENT.md` was worded to that.
- **Rule 31 (3)** was reworded, as allowed: every page but the landing page decides between dark and light mode by
  itself, and the landing page is always in dark mode.
- **The counter (4)** is not to be changed. The server no longer takes lines by language from it, which it never
  gave: `linesIn` puts the one total under the repository's main language. `DEPLOYMENT.md` no longer plans changes
  to repo-kloc-counter; its section says how the counter is used as it is.
- **Descriptions (5)** stay GitHub's, word for word. **The email picture (6)** stays without a link.
- **The code graph in light mode (7)** was to be looked at first, and the portfolio page did not answer. It had
  been opened through a server of files only, at port 5500, which answers 404 for `/api/catalogue`: the page then
  says "The projects could not be loaded." and its tabs do nothing. The website was started with `npm start`, at
  http://127.0.0.1:3000/, with the counter and the kept file, to be looked at there.
- **Tests.** 75, as before. Test 23 expects no tag from a topic, and Test 27 a counter that gives a total only;
  both were seen to fail before the code was changed.
- **Checked.** All 75 tests pass. The server, started anew on the kept file, answers 12 projects, the
  profile's repository not among them, and Overview was pictured in light and dark mode with the real code graph.
  crapper: 142 functions, the highest score 8.1. dryer, at 0.8: nothing. mutator, on `server/sync.ts` against the
  unit tests: 25 of 37 changes noticed; the 12 left swap `??` for `||` where both give the same, change the
  number in an error's text, or are in the reading past 100 repositories, which no test tries. `check-rules.sh`
  passes but for Rule 14 in the main folder.
- **Documents.** `RULES.md`, `MAINTAINER.md`, whose first chapter lost its two steps on topics, `TERMINOLOGY.md`,
  which lost the term topic, `TESTS.md`, `DEPLOYMENT.md`, `DECISIONS.md`.

#### Not done

- **`REQUIREMENTS.md`** was not changed: the draft of Requirement 15 waits in `DEPLOYMENT.md`, under "The
  catalogue, refreshed once a day", and Requirements 8, 10 and 14 are worded as before.
- **The code graph in light mode** is as it was, until it has been looked at. See Question 1.
- **The page's code for framework and technology tags**, and Tests 2, 3 and 7 that use them, were kept. See
  Question 3.
- **Rule 14 in the main folder** is still broken by `reference.png`, `current.png` and the saved HTML page.

#### Questions

1. **The code graph in light mode.** The picture of code per day is drawn on a dark card, `profile-card-dark.svg`,
   and Overview shows that dark card in light mode too, on the light page. Is that kept, or is a light card
   wanted, which the job in the profile's repository would have to draw as well? Proposal: keep the dark card.
2. **The other pages' dark background.** In dark mode the landing page is black, `#000000`, and the portfolio and
   contact pages are dark grey, `#141517`. Are those two made black as well, or do they stay grey? Proposal: they
   stay grey.
3. **Frameworks and technologies.** Requirement 10 says the search is by language, framework or technology, and
   the Filters popup had a group for each. With tags from GitHub alone no project has a framework or technology,
   so such a search finds nothing and the popup lists languages only. Is Requirement 10 worded again and that code
   and Tests 2, 3 and 7 cut down to languages? Proposal: yes, once the requirement says so.
4. **All the languages of a repository.** GitHub's API tells each language's share of a repository, in bytes, for
   one more request a repository after a push. Are a project's tags then all its languages, and its lines divided
   among them by those shares, which would be estimates and not counts? Now civeditor is 26.0 KLOC of C alone.
   Proposal: yes to both, so that the pie chart is of all the code.
5. **When the projects cannot be loaded**, the tabs of the portfolio page do nothing, so Overview cannot be opened
   though the commit graph and the code graph need no projects. And when the server's first read from GitHub
   fails, it does not ask again for an hour. Proposal: let the tabs work without the projects, and ask GitHub again
   at the next visit while the server has nothing.

### 20:37:32: the work paused, and where it stands

#### What changed

- **Why.** The work was paused, and its state was asked to be recorded in one place, to be taken up another time.
  Nothing but this section changed.
- **Nothing is committed.** The whole day's work is in the working tree: 38 files changed, added or removed, among
  them the new `server/sync.ts`, `server/github.json`, `web/dark.css`, `web/contact/email.png` and
  `.github/scripts/email-image.ts`, and `web/portfolio/projects.json` removed. To take it up: read it with
  `git status` and `git diff`, and commit it (Rule 0).
- **Done, and seen to work:**
  - The portfolio page's projects are the account's public repositories, read by the server from GitHub once a
    day, without forks, Junction2026_Sargas and the repository of the account's profile: 12 projects now.
  - The landing page is always dark, the rain on black, and Rule 31 says so.
  - The link to GitHub is in the portfolio page's bottom bar, where the contact page has LinkedIn's.
  - Overview shows the code graph under the commit graph.
  - The contact page's message box can be dragged taller, between the size it starts at and what fits the screen,
    and the email address is a picture.
  - A project's only tag is its main language, and all its lines are counted under it; repo-kloc-counter is used
    as it is, and GitHub's topics are not.
- **How it was last checked.** `npm test`: all 75 tests pass. `bash .github/scripts/check-rules.sh`: all pass but
  Rule 14 in the main folder. crapper: no function at 10 or more. dryer: nothing. The real catalogue and code
  graph were read from GitHub and looked at in light and dark mode, in Chromium, on one desktop screen.
- **To see the website**, in the project's folder, in Git Bash:
  `KLOC_COUNTER=../repo-kloc-counter CATALOGUE_FILE=../catalogue.json npm start`, then
  http://127.0.0.1:3000/portfolio/. The first start counts every project, which takes about half a minute and,
  of GitHub's 60 requests an hour, one for the list and at least one a repository; later starts read
  `../catalogue.json`. Without the two settings the
  projects show 0.0 KLOC. Not through a server of files only, such as the one at port 5500: there the page says
  "The projects could not be loaded." and its tabs do nothing.
- **Documents.** All were brought in step in the two sections before this one; none is behind.

#### Not done

- **Nothing is live.** `DEPLOYMENT.md` has the plan; of its work in the code, the daily catalogue is done, and the
  contact page on the current backend and the deploy job are not.
- **`REQUIREMENTS.md`** says none of today's changes: agents may not change it (Rule 2). See Questions 6 to 11.
- **The code graph in light mode** is the dark card, until it has been looked at. See Question 1.
- **The page's code for framework and technology tags**, and Tests 2, 3 and 7, are kept though no project has such
  a tag. See Question 3.
- **Not tested:** more than 100 repositories, malformed answers from GitHub, and any browser but Chromium.
- **A first start without `CATALOGUE_FILE`** makes the first visitor to the portfolio page wait half a minute.
- **Rule 14 in the main folder** is broken by `reference.png`, `current.png` and the saved HTML page. See
  Question 20.

#### Questions

Every question still open, each written out, so that no earlier section needs to be read.

From today:

1. **The code graph in light mode.** The picture of code per day is drawn on a dark card, and Overview shows that
   dark card on the light page too. Kept, or a light card as well, which the job in the profile's repository
   would have to draw? Proposal: keep the dark card.
2. **The other pages' dark background.** In dark mode the landing page is black, `#000000`, and the portfolio and
   contact pages dark grey, `#141517`. Black for those two as well? Proposal: they stay grey.
3. **Frameworks and technologies.** Requirement 10 says the search is by language, framework or technology. No
   project has a framework or technology now, so such a search finds nothing and Filters lists languages only. Is
   Requirement 10 worded again, and that code and Tests 2, 3 and 7 cut down to languages? Proposal: yes.
4. **All the languages of a repository.** GitHub's API gives each language's share of a repository, in bytes, for
   one more request a repository after a push. Are a project's tags then all its languages, and its lines divided
   among them by those shares, as estimates? Now civeditor is 26.0 KLOC of C alone. Proposal: yes to both.
5. **When the projects cannot be loaded**, the portfolio page's tabs do nothing, though the two graphs need no
   projects; and after a failed first read the server does not ask GitHub again for an hour. Proposal: let the
   tabs work without the projects, and ask again at the next visit while the server has nothing.

The requirements, which no longer say what the website does:

6. **Requirement 0** is still the template's instruction. Proposal: "These requirements apply to the website in
   current browsers on desktops, phones and tablets, in English."
7. **Requirements 2 to 6.** The logo's address in 2 answers 404, `brands` for `brand`. The page has the logo at
   the centre above the intro line, the header at the top left, and the tagline "Software Engineer in Lahti,
   Finland." at the bottom right; the intro line ends with a full stop. Proposal: word 2 to 6 so.
8. **Requirement 8.** The contact page has the logo as a link home, the title "Contact", the email address as a
   picture, a form for a name, an optional email address and a message in a box that can be dragged taller, and
   a link to LinkedIn. Proposal: word it so.
9. **Requirement 14** says "a live commit graph"; GitHub's graph counts commits, pull requests, issues and
   reviews, and Overview now has the code graph too. Proposal: "a live contribution graph, as on GitHub, and the
   picture of code per day of the account's profile".
10. **Requirement 15**, drafted in `DEPLOYMENT.md`: "The portfolio page's projects, their descriptions, dates,
    languages and KLOC will be read from the account's public repositories on GitHub by the server, once a day,
    without anything being committed. A project's tag is the main language GitHub names for its repository, and
    its KLOC are counted under it." Put in as it is?
11. **A requirement for the rain.** Proposal: "The landing page's background will show green signs lit by falling
    light, never behind its text", and then three tests: it is painted, never behind text, none with reduced
    motion. Without a requirement Rule 25 allows no test of the rain.

The rain:

12. **Speed.** A fifth slower than the reference, `fallSpeed` 0.24, and signs turn into other glyphs about twice
    a second. Proposal: keep both.
13. **Strength.** `.rain` has an `opacity` of 0.85. Proposal: keep.
14. **Film grain.** The reference has it, the rain does not. Proposal: leave it out.
15. **Size.** Signs of 24 px on every screen, which is 17 columns on a phone. Proposal: keep.
16. **The reference's licence** is kept in the glyph sheet, where it weighs 0.8 kB of Rule 28's 14. Proposal: keep.

Accessibility:

17. **Pausing the intro line.** WCAG 2.2's criterion 2.2.2, level A, asks for a way to pause what changes by
    itself for more than 5 seconds; the adjective changes every 2.6 seconds for as long as the page is open, and
    Requirement 2 allows two buttons only. Proposal: stop after one round of the six adjectives; or allow a third,
    small button to pause it.
18. **A rule for accessibility.** `.github/ACCESSIBILITY.md` aims at WCAG 2.2, but no rule or requirement does,
    so Rule 25 allows no accessibility test. Proposal: a rule that the website meets WCAG 2.2 AA, then one test a
    page with axe-core, in light and dark mode.
19. **Three smaller ones.** The contact form's fields are named by their placeholders only, which go when
    something is typed; proposal: small visible labels above them. The commit graph's lightest greens are 1.17
    and 1.84 to 1 against their card in light mode, where AA asks 3 to 1; proposal: keep GitHub's greens and give
    the days in a table for screen readers. The pie's shares are whole per cents; proposal: one decimal for a share
    under 1 %, as GitHub shows it.

The repository:

20. **`reference.png`, `current.png` and `Carl Nordenbrink — Software Engineer.html`** are in Git, in the main
    folder, which then holds 11 files where Rule 14 allows 8. Proposal: delete the two pictures, and move the HTML
    design out of the repository.
21. **`check-rules.sh`** counts 10 files there and not 11: it misses the HTML file, whose name Git writes in
    quotes. Proposal: mend `files` in the script.
22. **The Acknowledgements of `README.md`.** Is the line on what the development was accelerated with still right?
23. **`.github/SECURITY.md`** still holds the placeholder for whom to tell of a vulnerability. Which address?

Going live:

24. **The Raspberry Pi.** What do `uname -m` and `node --version` print there? `aarch64` and `v26` or more are
    needed.
25. **GitHub's page of contributions is not an API**, so GitHub may change it without notice; the commit graph
    then stays as it was last read until `server/github.ts` is changed. Proposal: keep it, as it needs no token.

26. **The landing page on very short screens.** It was once proposed to shrink the logo and the gaps around it
    below 360 px of height, so that nothing overlaps at 320×256. It was not looked at today whether that is so
    now. Proposal: try it at that size before going live.

Questions of earlier sections that today's work answered, and that need no answer any more: the rain in light
mode, as the landing page is always dark; a catalogue made by hand and what it should hold, as GitHub's
repositories are read; a language without a colour, which is now drawn in grey. The readings of the rules that
were never confirmed, such as the limit of 100 tests, stand as `DECISIONS.md` records them.
