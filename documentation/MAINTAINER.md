# portfolioshowoff: maintainer's guide

1. [Add a project to the portfolio](#add-a-project-to-the-portfolio)
2. [How the code works](#how-the-code-works)
   - [Files and folders](#files-and-folders)
   - [Diagram](#diagram)
   - [The pages](#the-pages)
   - [The catalogue](#the-catalogue)
   - [The server](#the-server)
   - [Tests](#tests)
   - [Rules for changing the code](#rules-for-changing-the-code)

## Add a project to the portfolio

You need Node.js 26 or newer, Git (on Windows, Git Bash), and a clone of the project you add. The project must be a
public repository of the account in `projects.json`, and not a fork: the website shows anyone its name, description
and code. Once, in the project's folder, run `npm ci` and then `npx playwright install chromium`, which fetches
the browser the tests use. It takes about ten minutes.

1. **Count the project's lines.** In Git Bash, in the folder of the project you add, count the lines that are not blank,
   once for each language, here Python:

   ```
   git ls-files '*.py' ':!.github' ':!.claude' | xargs cat | grep -cv '^[[:space:]]*$'
   ```

   It prints a number, such as `1038`. Do the same with `'*.c'`, `'*.css'` and so on for each language it has.
2. **Add the project to the catalogue.** Open `web/portfolio/projects.json` and add an entry to `projects`, anywhere in
   the list, since the page sorts it:

   ```json
   {
     "name": "atlas-maker",
     "description": "A Windows app that packs PNG images of one resolution into a single atlas.",
     "url": "https://github.com/cnordenb/atlas-maker",
     "updated": "2026-10-27",
     "languages": { "C": 1038 },
     "frameworks": [],
     "technologies": ["CMake"]
   }
   ```

   `updated` is the date of the project's last commit (`git log -1 --format=%cs`). `languages` holds the counts of
   step 1, under the names GitHub gives the languages. Spell a tag the same way in every project, such as `Node.js`,
   or the filters list it twice.
3. **Give a new language its colour.** If a language is not yet in `colours`, at the top of `projects.json`, add it
   there with the colour GitHub gives it, such as `"Rust": "#DEA584"`. The colours are in `github_languages.csv` of
   the `colour_codes` repository, or else in GitHub's own list, `languages.yml` of github.com/github-linguist/linguist,
   as `color`.
4. **Run the tests.** In the project's folder, run `npm test`. It ends without `failed` when all is well. If
   Test 62 fails, its message names the project and the field, or the language without a colour, such as
   `projects.json: project 5: updated must be a date as YYYY-MM-DD` or
   `projects.json: colours: Rust must be a colour as #rrggbb, e.g. #3572A5`: mend it and run the tests again.
5. **Look at the page.** Run `npm start` and open http://127.0.0.1:3000/portfolio/. The project is in the list, and in
   the Overview tab its languages are in the pie chart. Stop the server with Ctrl+C.
6. **Leave it for review.** Only humans commit (Rule 0): read the change with `git diff`, then commit it.

## How the code works

The website is three pages in `web/`, each a folder with its own `index.html` (Rule 32): the landing page at `/`, the
portfolio page at `/portfolio/` and the contact page at `/contact/`. Each page loads `site.css`, its own style sheet
and one script. The scripts are TypeScript in `src/`, which the build compiles into `web/js/`; nothing else is
bundled, and there is no framework. The server, `server/main.ts`, serves `web/`, takes the contact form's messages and
fetches the commit graph from GitHub. Node runs its TypeScript as it is, without a build.

### Files and folders

| File or folder | What it holds |
| --- | --- |
| `web/` | The website as the browser gets it: `index.html` (the landing page), `site.css` (colours, light and dark mode, the top bar, the buttons, links out of the website), `landing.css` (the landing page's layout, and its black background in dark mode), `logo.svg` (the logo, which every page draws, and the icon in the browser's tab) and `glyphs.svg` (the glyph sheet of the rain). |
| `web/portfolio/` | The portfolio page, its style sheet, the catalogue `projects.json`, and `github.svg`, GitHub's mark. |
| `web/contact/` | The contact page, its style sheet, and `linkedin.svg`, LinkedIn's mark. |
| `web/js/` | The build's output. Git leaves it out; `npm run build` makes it again. |
| `src/` | The pages' TypeScript: `landing.ts` (the intro line), `rain.ts` (the rain), `contact-form.ts` (sends the contact form), `fields.ts` (reads a field of outside JSON) and `tsconfig.web.json`, the build's settings. |
| `src/portfolio/` | The portfolio page: `catalogue.ts` (the data and its checks), `browse.ts` (search, sort, filters), `overview.ts` (the pie's shares, KLOC), `calendar.ts` (the commit graph's data and its checks, used by the server too), `charts.ts` (the pie chart and the commit graph, in SVG) and `portfolio.ts`, which ties them to the page. |
| `server/` | The server: `main.ts` (starts it), `app.ts` (routes), `contact.ts` (checks a message, limits each address, sends it with Resend), `github.ts` (fetches the commit graph from GitHub, at most once an hour), `files.ts` (serves `web/`), `tsconfig.node.json` (type checks the server and the tests) and `.env.example`. |
| `tests/` | The tests, in `unit/`, `browser/` and `maintainability/`; see [Tests](#tests). |
| `documentation/` | This guide, `RULES.md`, `REQUIREMENTS.md`, `TESTS.md`, `DECISIONS.md`, `TERMINOLOGY.md`, `DEPLOYMENT.md` (the plan and the steps for putting the website at nordenbrink.fi), and the development log in `DEVLOG/`. |
| `package.json`, `package-lock.json` | The commands `npm run ...` runs, and the exact versions of the tools: TypeScript, Playwright, c8. |
| `README.md` | Introduces the project. |
| `LICENSE` | The terms under which anyone may use the project. |
| `AGENTS.md` | What an AI agent must know before it changes anything here: what to read first, what it must never do, and when a change is done. |
| `CLAUDE.md` | The same for Claude Code, which reads this file by itself. It loads `AGENTS.md` and `RULES.md`. |
| `.claude/skills/` | Step-by-step procedures for AI agents, one folder each, such as how to write the development log. `ub-mode` is copied from another project and keeps its licence beside it. |
| `.claude/settings.json` | Stops Claude Code from committing and from changing `REQUIREMENTS.md`. |
| `.github/` | What GitHub shows contributors: how to contribute, report a bug or a security hole, and the pull request form. |
| `.github/workflows/checks.yml` | Tells GitHub to run the checks and the tests on every push and pull request. |
| `.github/scripts/check-rules.sh` | Checks the rules a script can check; see [Tests](#tests). |
| `.gitattributes`, `.gitignore` | How Git treats line endings, and which files it leaves out. |

### Diagram

```mermaid
flowchart LR
  landing["web/index.html"] --> landingTs["src/landing.ts"]
  landingTs --> rainTs["src/rain.ts"]
  rainTs --> glyphs["web/glyphs.svg"]
  portfolioPage["web/portfolio/index.html"] --> portfolioTs["src/portfolio/portfolio.ts"]
  portfolioTs --> catalogueTs["catalogue.ts"]
  portfolioTs --> browseTs["browse.ts"]
  portfolioTs --> overviewTs["overview.ts"]
  portfolioTs --> chartsTs["charts.ts"]
  portfolioTs --> calendarTs["calendar.ts"]
  portfolioTs -- "GET /api/commit-graph" --> appTs["server/app.ts"]
  contactPage["web/contact/index.html"] --> contactTs["src/contact-form.ts"]
  contactTs -- "POST /api/contact" --> appTs
  mainTs["server/main.ts"] --> appTs
  appTs --> filesTs["server/files.ts"]
  appTs --> contactCheck["server/contact.ts"]
  contactCheck --> resend["Resend"]
  appTs --> githubTs["server/github.ts"]
  githubTs --> github["GitHub API"]
  githubTs --> calendarTs
```

### The pages

- **Colours.** `web/site.css` names every colour once, as `--bg`, `--text`, `--accent` and so on, and names them again
  under `@media (prefers-color-scheme: dark)`. So the device chooses light or dark mode (Rule 31); change a colour in
  both places. All three pages use them. `web/portfolio/portfolio.css` adds the commit graph's four greens, `--g1` to
  `--g4`, which are GitHub's own. The pie's colours are those of the languages, in the catalogue. The contact page
  sets `--accent` to the text's colour, so its button and the border of the field being typed in are drawn in it.
  The landing page sets `--bg` to black in dark mode, in `web/landing.css`, as the rain's reference has it; the
  other pages keep the `--bg` of `site.css`. Every text must meet WCAG 2.2 AA contrast against what is behind it,
  as `.github/ACCESSIBILITY.md` asks: 4.5 to 1, or 3 to 1 for large text. Check a new colour in both modes, and on
  hover too: the Portfolio button's hover tint, `--tint`, changes the background behind its label.
- **The top bar** is `<header class="top-bar">` on every page, styled in `web/site.css`. On the landing page it holds
  the header, "Carl Nordenbrink"; on the contact and portfolio pages, the logo at the left, a link named "Home" to the
  landing page, and the page's title, `<h1 class="page-title">`, at the centre. On screens less than 30rem (480 px)
  tall, it is lower. The landing page's `<footer class="bottom-bar">` holds the tagline; the contact page's, the link
  to LinkedIn.
- **Links out of the website**, to LinkedIn and GitHub, have the class `out`: `site.css` puts "↗" after them, and each
  has a hidden "(opens in a new tab)" for screen readers, as they open in a new tab. The portfolio page's project links
  say the same through `aria-describedby="new-tab"`.
- **The contact form** names each field by its placeholder, "Your name (required)" and so on; the same words are in a
  hidden `<span class="sr">` in each `<label>`, so screen readers read them too. The email is optional.
- **The landing page's middle** is the grid `.centre` in `web/landing.css`, three rows over the whole screen: the
  logo at the foot of the first, the intro line in the second and the buttons at the top of the third. The two outer
  rows are always as tall as each other, so the intro line stays at the centre of the screen (Req. 6).
- **The logo** is kept once, in `web/logo.svg`, as the symbol `#logo`: the path `#mono` drawn first in white with a
  thick outline, then over it in the colour of whatever draws it. Each page draws it with
  `<svg viewBox="0 0 540 540"><use href="logo.svg#logo"/></svg>` (`../logo.svg` from a folder), in `--navy` through
  `fill: currentColor`, so it changes with light and dark mode. The file draws it in navy too, as the icon in the
  browser's tab.
- **No scrolling.** The landing and contact pages must fit every screen (Rule 29). The contact page's message box
  shrinks to fit, and the intro line's size follows the screen's width. Test 59 tries five screen sizes.
- **The intro line's words** are the `<span>`s inside `<span class="words">` in `web/index.html`. The word shown has
  the class `on`; the first has it to begin with. Every 2.6 seconds (`turnMs`), `src/landing.ts` takes `on` from the
  word shown, and when that word has faded out, gives `on` to the next. The fade itself is the `transition` in
  `web/landing.css`. All the words share one cell of a grid, aligned right, so the line keeps the width of the longest
  word and does not move. To add a word, add a `<span>`. A device set to reduce motion sees the first word only.
- **The rain** is drawn by `src/rain.ts` on `<canvas class="rain">`, which lies behind everything else on the landing
  page. It is made to look as the reference, github.com/Rezmason/matrix: the signs stand still in a grid, and only
  light falls. A sign is a square of 24 px (`minCell`); a screen whose longer side is over 1920 px gets bigger
  signs, never more than 80 along that side (`maxColumns`). `light` gives each sign its light at a moment: down
  every column runs a wave, brightest at its lower end and fading upwards, at a speed (`fallSpeed`) and a start of
  the column's own. `hue` turns the light into a level, 0 to 24; the lowest sign of a wave is the tip, level 25.
  Each sign turns into another glyph about every half second (`cycleSpeed`). A device set to reduce motion gets no
  rain.
- **The rain's glyphs** are in `web/glyphs.svg`, the glyph sheet: one path that draws the 57 glyphs in one column,
  each in a square of 640 units, already mirrored. Its `<desc>` holds the reference's licence; keep it.
- **The rain's coats.** Every frame, `paint` lays the rain from three coats: the cores of the signs, their rims,
  which are the same glyphs drawn bolder and fainter, and the glow. A coat's look (`signLooks`, `glowLook`) lists
  stops, as a gradient does: from which level on which colour, and how strongly it is drawn. The colours are the
  seven that start with `--rain` in `web/site.css`, one set for light and one for dark mode; the script reads
  them, so each must be written as `#rrggbb`. The glow is drawn small, 7 pixels a sign (`glowPitch`), and stretched
  over the screen, which makes it soft; `halo` adds four more layers of it, each half as big as the one before
  and so twice as blurred, as strongly as `glowShares` says. `cutFaint` first drops what is faint from each layer,
  so that only bright signs glow: a higher `cutGain` keeps more.
- **The rain's speed of drawing.** A coat keeps the shapes of all lit signs (`shapes`), where `stamp` changes a
  sign only when its glyph changes, and colours them with a picture of one pixel a sign (`small`). The canvas has
  three quarters of the screen's pixels (`sharpness`), as the reference has, and at most 27 a sign (`maxPitch`).
  It is drawn at every frame of the browser. When drawing is slow, as on a device without a graphics card, frames
  are left out until drawing takes at most a quarter of the time (`maxLoad`).
- **The rain and the text.** No sign is drawn where the header, the logo, a line of text or a button is, so their
  contrast stays as it was; `landing.ts` names those parts. Within three signs of them (`reach`) the rain fades.
- **Changing the rain.** Slower or faster: `fallSpeed`, now 0.24, where the reference has 0.3. Fainter or stronger:
  the `opacity` of `.rain` in `web/landing.css`, now 0.85. Bigger signs: `minCell`. Longer waves: `raindropLength`.
  More or less glow: the strengths of `glowLook`. Other colours: the `--rain` colours in `web/site.css`. The black
  behind the rain in dark mode: `--bg` in `web/landing.css`. Then run `npm start` and look at the landing page in
  light and dark mode; no test looks at the rain.
- **The 14 kB limit.** Everything the landing page loads, gzipped, must add up to at most 14 kB (Rule 28). It is about
  11.5 kB, `logo.svg` and `glyphs.svg` included; the glyph sheet is 4.6 kB of it. Test 42 measures it.

### The catalogue

`web/portfolio/projects.json` holds `account`, the GitHub account of the commit graph, which the server reads when it
starts; `colours`, the colour GitHub gives each language, such as `"Python": "#3572A5"`; and `projects`, only public
repositories of the account that are not forks. Each project's `languages` counts its lines of code for each
language: the KLOC are those counts in thousands. `catalogue.ts` checks the file when the server starts and when the
page loads, and asks a colour of every language a project has. A wrong field stops the server, or the page with "The
projects could not be loaded.", and the server's or the browser's console names the field.

- **Search** keeps the projects with a tag that starts with what was typed, or has a word that does: `js` finds
  `Node.js`, `pyth` finds `Python`. Case does not matter.
- **Filters** keep a project that has any chosen tag of a kind, and that for every kind something is chosen in: Python
  or TypeScript, and Node.js.
- **The pie chart** names the five languages with the most lines and puts the rest together as "Other", so that it
  stays readable; with six languages or fewer, it names them all (`slices` in `overview.ts`). Each slice, and its
  square in the legend, has its language's colour from `colours`, and Other the muted grey (`colourOf`).
- **The commit graph** is GitHub's contribution graph of the account, as on its profile: a square for each day of the
  last year, a column for each week from Sunday at the top, in GitHub's five shades of green. GitHub chooses each
  day's shade, by how many contributions it has: commits, pull requests, issues and reviews. The page asks the
  website's server for it, at `/api/commit-graph`, when Overview is first opened and again every 5 minutes. The
  server reads it at most once an hour (`hourly` in `server/github.ts`) from the page that GitHub's profile draws it
  from, `https://github.com/users/<account>/contributions`, which needs no token. From each day's square there it takes
  the date and the shade, from the hidden text beside it the count, such as "3 contributions on November 23rd.", and
  `calendar.ts` checks what it found. While GitHub cannot be reached, the server keeps the last graph it read.

### The server

`npm start` builds the pages and serves them at http://127.0.0.1:3000/. Open the website there, not as files nor
through a server of files only, such as VS Code's Live Server: the commit graph and the contact form ask this server,
which those do not run, and they say they could not load or send. To send the contact form's messages, copy
`server/.env.example` to `server/.env` and fill in `RESEND_API_KEY` (from resend.com), `MAIL_TO` (where messages go)
and `MAIL_FROM` (a sender on a domain Resend has verified). Without them the form answers "The contact form is not set
up yet." Git leaves `server/.env` out; never commit it.

The commit graph needs no setting. If the Overview tab says "The commits could not be loaded from GitHub.", the
server's console says why. `GitHub answered 404.` means that GitHub has no such account: check `account` in
`projects.json`. `The commit graph has no weeks.` (or days, date, count, level) means that GitHub has changed its page:
open
`https://github.com/users/<account>/contributions` in a browser, see how a day is written there now, and change
`server/github.ts` and the page in Test 21 (`githubPage` in `tests/unit/server.test.ts`) to match.

On a server on the internet, run it behind a web server such as nginx that forwards to `127.0.0.1:3000`. The server
limits each address to 5 messages in 10 minutes. It takes the address from the last entry of `X-Forwarded-For`, so the
proxy must add the visitor's address there, as nginx does with
`proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;`. Without it, every visitor shares the proxy's address
and one visitor's five messages stop everyone's.

### Tests

Run all the tests with `npm test`. GitHub runs them on every push and pull request; a green tick in the
repository's **Actions** tab means they all passed. `npm test` runs, in order:

1. `npm run check`: the type checker, over the server, the pages' TypeScript and the tests.
2. `npm run test:unit`: the unit tests in `tests/unit/`, Tests 1 to 22. Those of the server fake Resend's and
   GitHub's answers.
3. `npm run test:browser`: the browser tests in `tests/browser/`, Tests 23 to 61. Playwright builds the pages, starts
   the server on port 4173 and opens Chromium. `fixtures.ts` holds the data they use instead of the real catalogue and
   commit graph.
4. `npm run test:maintainability`: the maintainability tests in `tests/maintainability/`, Tests 62 to 65.

`TESTS.md` lists every test with its purpose. `npm run coverage` measures which code the unit and browser tests run,
into `coverage/lcov.info`.

GitHub also runs `.github/scripts/check-rules.sh`, which checks what a script can check without knowing the language of
the code: that no folder holds too many files, that no two files share a name, that no line or file of code is too long,
that the development log keeps its form, and that `TESTS.md` numbers its tests 1, 2, 3 and so on. Run it yourself before
you commit, from the project's folder:

```
bash .github/scripts/check-rules.sh
```

On Windows, run it in Git Bash. Each line says `ok`, `skip`, `todo` or `FAIL`, and every `FAIL` names the file and the
rule. A `todo` does not fail: it lists the placeholders, names in double braces, still to fill in from the template.

There may be at most 100 tests. When you add, change or remove one, update `TESTS.md`.

AI agents write code by `ub-mode`, which runs three tools that are not part of the project: crapper, which scores
each function by how complex it is and how much of it the tests run; dryer, which finds code written twice; and
mutator, which changes the code on purpose to see whether a test notices. They need Python 3.11 or newer; for C also
gcc, CMake and gcovr (`pip install gcovr`), and on Windows Ninja. To have them, clone them once next to the project's
folder, in Git Bash:

```
cd ..
git clone https://github.com/cnordenb/crapper
git clone https://github.com/cnordenb/dryer
git clone https://github.com/cnordenb/mutator
```

The first run of each sets itself up. What they write in the project, `.metrics/` and `target/`, Git leaves out.
`AGENTS.md` lists the languages they work for. Here, run crapper on the code only, `../crapper/crapper -s src -s
server`; it takes the coverage from `npm run coverage`.

### Rules for changing the code

`RULES.md` has the full list; the tests and `check-rules.sh` check most of it.

- TypeScript, CSS and HTML only (Rule 5); data in JSON.
- No file over 400 lines of code, no function over 60, and no line over 120 characters.
- No folder over 7 files, except `documentation/DEVLOG/` and `server/`; the main folder may hold 8.
- No two files with the same name, except `SKILL.md` and `index.html`.
- No comments in the code. Explain what needs explaining in this guide instead.
- The landing page stays within 14 kB gzipped, and neither it nor the contact page scrolls.
- The tools are installed with `npm ci`, never with `npm install` (Rule 33). To change a tool's version, change it in
  `package.json`, run `npm update` with the tool's name, such as `npm update typescript --package-lock-only`, which
  brings `package-lock.json` up to date for that tool only, then `npm ci`, then `npm test`. After changing
  Playwright, `npx playwright install chromium` fetches its browser again.
- `REQUIREMENTS.md` defines what the project does, and only the chief developer may change it.
- Record what you change, and why, in the last part of `documentation/DEVLOG/`, under the day's date, and list any
  decision in `DECISIONS.md`.
- Only humans commit. AI agents leave their work for a human to read, test and commit.
