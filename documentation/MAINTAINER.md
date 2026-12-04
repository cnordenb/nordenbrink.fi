# nordenbrink.fi: maintainer's guide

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

The website lists the projects by itself: once a day the server reads the public repositories of the account in
`server/github.json` from GitHub. So a project is added on GitHub, in a browser, signed in to that account.

1. **Make the repository public.** It must belong to the account and not be a fork: the website shows anyone its
   name, description, main language and lines of code. On the repository's page: Settings, then Change visibility.
2. **Describe it.** On the repository's page, the gear beside About: what you write under Description is what the
   portfolio page shows under the project's name. The project's tag is the language GitHub shows first for it.
   Under Topics, add the frameworks and technologies it uses, such as `nodejs` or `ci-cd`; those that the settings
   spell become its tags too (step 5).
3. **Wait a day, or read at once.** The project is on the website within a day. To see it at once, on the machine
   of the server, delete the catalogue file, `server/catalogue.json` or the one `CATALOGUE_FILE` in `server/.env`
   names, and restart the server. The projects are back within seconds; their KLOC show 0.0 for about half a minute,
   while every project is counted again.

That is all, unless something of the project is new to the website. Then change `server/github.json`, for which
you need Node.js 26 or newer and Git, and once, in the project's folder, `npm ci` and then
`npx playwright install chromium`, which fetches the browser the tests use; it takes about ten minutes.

4. **Give a new language its colour.** A language that is not in `colours` is drawn in grey in the pie chart. Add
   it with the colour GitHub gives it, such as `"Rust": "#DEA584"`. The colours are in `github_languages.csv` of the
   `colour-codes` repository, or else in GitHub's own list, `languages.yml` of github.com/github-linguist/linguist,
   as `color`.
5. **Show a new topic as a tag.** A topic is a tag only once the settings spell it: add it to `frameworks` or to
   `technologies`, as GitHub writes it and as the page is to show it, such as `"nodejs": "Node.js"`.
6. **Keep a repository off the website.** Add its name to `hidden`, which now holds Junction2026_Sargas and the
   repository of the account's profile.
7. **Run the tests.** In the project's folder, run `npm test`. It ends without `failed` when all is well. If
   Test 96 fails, its message names what is wrong in the file, such as
   `github.json: colours: Rust must be a colour as #rrggbb, e.g. #3572A5`: mend it and run the tests again.
8. **Leave it for review.** Only humans commit (Rule 0): read the change with `git diff`, then commit it. The
   website has it when the commit is live and the server has started again.

## How the code works

The website is three pages in `web/`, each a folder with its own `index.html` (Rule 32): the landing page at `/`, the
portfolio page at `/portfolio/` and the contact page at `/contact/`. Each page loads `site.css`, its own style sheet
and one script. The scripts are TypeScript in `src/`, which the build compiles into `web/js/`; nothing else is
bundled, and there is no framework. The server, `server/main.ts`, serves `web/`, takes the contact form's messages and
reads the catalogue, the commit graph and the code graph from GitHub. Node runs its TypeScript as it is, without a
build.

### Files and folders

| File or folder | What it holds |
| --- | --- |
| `web/` | The website as the browser gets it: `index.html` (the landing page), `site.css` (the colours of light mode, the top bar, the bottom bar, the buttons, links out of the website), `dark.css` (the colours of dark mode), `landing.css` (the landing page's layout, its black background and the rain's colours), `logo.svg` (the logo, which every page draws, and the icon in the browser's tab), `external.ico` (the icon after links out of the website) and `glyphs.svg` (the glyph sheet of the rain). |
| `web/portfolio/` | The portfolio page, its style sheets, `portfolio.css` and `overview-tab.css` (Overview), `github.svg`, GitHub's mark, and `languages.svg`, the languages' logos. |
| `web/contact/` | The contact page, its style sheet, `linkedin.svg`, LinkedIn's mark, and `email.png`, the email picture. |
| `web/js/` | The build's output. Git leaves it out; `npm run build` makes it again. |
| `src/` | The pages' TypeScript: `landing.ts` (the intro line), `rain.ts` (the rain), `contact-form.ts` (sends the contact form), `fields.ts` (checks outside JSON field by field, for the pages and the server) and `tsconfig.web.json`, the build's settings. |
| `src/portfolio/` | The portfolio page: `catalogue.ts` (the catalogue's shape and its checks, used by the server too), `browse.ts` (search, sort, filters), `overview.ts` (the pie's shares, KLOC, the stack, the largest and the last pushed project, the code graph's days and their checks), `calendar.ts` (the commit graph's data and its checks, used by the server too), `charts.ts` (the pie chart, the commit graph and the code graph, in SVG), `scrollbar.ts` (Browse's scrollbar) and `portfolio.ts`, which ties them to the page. |
| `server/` | The server: `main.ts` (starts it), `app.ts` (routes), `contact.ts` (checks a message, limits each address, sends it with Resend), `github.json` (the settings), `catalogue.json` (the projects and their KLOC as last read, written by the server, left out by Git), `sync.ts` (reads the settings, and the catalogue from GitHub once a day), `github.ts` (fetches the commit graph from GitHub at most once a day, and the code graph's days once an hour), `forgejo.ts` (fetches the commit graph from Forgejo at most once an hour), `files.ts` (serves `web/`), `tsconfig.node.json` (type checks the server, the tests and the scripts) and `.env.example`. |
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
| `.forgejo/workflows/release.yml` | Tells Forgejo to run the checks and the tests on every push, and to put `master` live on the Pi; see `DEPLOYMENT.md`. |
| `.github/scripts/check-rules.sh` | Checks the rules a script can check; see [Tests](#tests). |
| `.github/scripts/email-image.ts` | Draws the email picture: `npm run email-image -- nameexample.com`. |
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
  portfolioTs -- "GET /api/catalogue, /api/commit-graph, /api/forgejo-graph, /api/code-graph" --> appTs["server/app.ts"]
  contactPage["web/contact/index.html"] --> contactTs["src/contact-form.ts"]
  contactTs -- "POST /api/contact" --> appTs
  mainTs["server/main.ts"] --> appTs
  mainTs --> githubJson["server/github.json"]
  mainTs --> syncTs["server/sync.ts"]
  appTs --> filesTs["server/files.ts"]
  appTs --> contactCheck["server/contact.ts"]
  contactCheck --> resend["Resend"]
  appTs --> githubTs["server/github.ts"]
  syncTs --> githubTs
  syncTs --> counter["../repo-kloc-counter"]
  syncTs --> catalogueTs
  githubTs --> github["GitHub"]
  githubTs --> calendarTs
  appTs --> forgejoTs["server/forgejo.ts"]
  forgejoTs --> forgejo["Forgejo"]
  forgejoTs --> calendarTs
```

### The pages

- **Colours.** `web/site.css` names every colour once, as `--bg`, `--text`, `--accent` and so on, for light mode,
  and `web/dark.css` names them again for dark mode; change a colour in both files. The portfolio and contact
  pages link `dark.css` with `media="(prefers-color-scheme: dark)"`, so the device chooses light or dark mode
  (Rule 31). The landing page links it without `media`, and so is always dark, whatever the device prefers; on top
  of it `web/landing.css` sets `--bg` to black, as the rain's reference has it, and says `color-scheme: dark`.
  `web/portfolio/overview-tab.css` adds the commit graph's four greens, `--g1` to `--g4`, which are GitHub's own,
  and the code graph's green and red, `--added` and `--removed`, in both modes. The
  pie's colours are those of the languages, in the settings. The contact page sets `--accent` to the text's colour,
  so the border of the field being typed in is drawn in it. Every text must meet WCAG 2.2 AA
  contrast against what is behind it, as `.github/ACCESSIBILITY.md` asks: 4.5 to 1, or 3 to 1 for large text. Check
  a new colour in both modes.
- **The buttons** (`.button` in `web/site.css`) look like Windows XP's in its Olive Green theme, in every mode, with
  the colours of that theme. The face is one solid colour, `--face`, and its light top, the strip near its bottom
  and the ring of hover (orange) and keyboard focus (green) are inset `box-shadow`s, not gradients, because axe-core
  cannot judge the contrast of text on a gradient, and Tests 93 to 95 then fail. The Portfolio and Send buttons
  (`.primary`) are lettered in dark orange, `#87410b`, which meets 4.5 to 1 on the face even while pressed. Every
  button is 100 by 28 pixels with its label in Tahoma at 11 pixels, as the theme's, times `--scale` (1.15), on
  every screen; to make the buttons bigger or smaller, change `--scale` alone, and the proportions stay. Its border is
  `#95a27b`, the colour the theme's dark olive line takes on screen. `will-change: transform` makes Chrome smooth
  the label in grey, not in colour, which is the nearest a browser comes to the theme's unsmoothed text; `-webkit-text-stroke` makes the letters a
  little heavier.
- **The portfolio page's width.** The tabs and their box are at most 74rem wide (`.portfolio` in
  `web/portfolio/portfolio.css`), and fill narrower screens.
- **Overview fits its box** on a screen 48rem wide or wider, without scrolling (Test 86). `.stats` in
  `web/portfolio/overview-tab.css` is a grid of four rows: Languages, Size and Stack; the commit graph of GitHub; that
  of Forgejo; and the code graph, which takes the height left, at least 8rem. Each commit graph's box, `.commits
  .graph`, is as tall as its squares need at its width, and its row gives way when the screen is too low for all
  four: `commitGraph` in `charts.ts` then makes the squares smaller to fit the box's height. Below 64rem, on a tablet, Size has a row of its own under Languages and Stack. The
  Size table puts two of its figures on each row; below 48rem, and between 64rem and 80rem, where its card is narrow,
  `display: contents` sets them one under the other; between 64rem and 80rem the pie's legend has one column too. The
  stack shows the four tags
  of the frameworks and technologies with the most projects (`stackOf` in `overview.ts`, `stackShown` in
  `portfolio.ts`), and says so when no project has one. Each graph's card has its caption, its status and its key on one
  row. All of Overview's text is one size, `--overview-text`, in the graphs too: `charts.ts` draws them a pixel to a
  pixel, to the size of their box, `#graph` and `#code`, and `graphIn` in `portfolio.ts` draws them again when that box
  changes size. The commit graph's squares grow with the box's width, from 10 to 30 pixels (`leastPitch` and
  `mostPitch`); the code graph's bars fill its box. On narrower screens the cards stand one below the other, and
  Overview scrolls; so does the commit graph, sideways, when it is wider than the screen.
- **Browse's scrollbar** is drawn by the page, as no browser lets CSS set the width of its own in all of them:
  Firefox reads no `::-webkit-scrollbar`. The list, `#projects`, hides the browser's scrollbar
  (`scrollbar-width: none`), and beside it, in `.list-box`, stand the track `#scrollbar`, 30px wide, and its thumb
  `#thumb`. `attachScrollbar` in `src/portfolio/scrollbar.ts` places the thumb whenever the list scrolls, changes
  size or gets other projects (`thumbPlace`), scrolls the list when the thumb is dragged, and by a screen when the
  track is clicked above or below the thumb. The wheel, touch and keys scroll the list itself. Its width and colours
  are in `.scrollbar` and `.thumb` in `web/portfolio/portfolio.css`.
- **The top bar** is `<header class="top-bar">` on every page, styled in `web/site.css`. On the landing page it holds
  the header, "Carl Nordenbrink"; on the contact and portfolio pages, the logo at the left, a link named "Home" to the
  landing page, and the page's title, `<h1 class="page-title">`, at the centre. On screens less than 30rem (480 px)
  tall, it is lower. The landing page's `<footer class="bottom-bar">` holds the tagline; the contact page's, the link
  to LinkedIn; the portfolio page's, the link to the account on GitHub, below the tabs, in the same place.
- **Links out of the website**, to LinkedIn and GitHub, have the class `out`: `site.css` puts the icon
  `web/external.ico` after them, as a mask in the link's colour, and each has a hidden "(opens in a new tab)" for
  screen readers, as they open in a new tab. The portfolio page's project links show the same icon, from
  `portfolio.css`, and say the same through `aria-describedby="new-tab"`.
- **The contact form** names each field by its placeholder, "Your name (required)" and so on; the same words are in a
  hidden `<span class="sr">` in each `<label>`, so screen readers read them too. The email is optional.
- **The message box** can be dragged taller by its corner, never shorter than it starts, and never so tall that the
  send button leaves the screen. `web/contact/contact.css` does it without a script. The box's `<label>` is a grid
  of one row that takes the room the form has left. An empty `::before` of 8rem in that row is the size the box
  starts at, and the box's `min-height: 100%` keeps it as tall as the row, so 8rem is its least; on a low screen
  the row, and so the box, is lower. `max-height: 100%` stops it at the row, which never grows past the screen.
- **The email picture.** The contact page shows the email address as `web/contact/email.png`, not as text and
  not as a link, so that a program that gathers addresses from pages finds none. Its `alt` says the address in
  words, "carl at nordenbrink dot fi", for screen readers. To change the address, run
  `npm run email-image -- nameexample.com` with the new one: `.github/scripts/email-image.ts` opens the contact
  page in Chromium, writes the address where the picture is, in the page's own font, and saves that as the
  picture, black on nothing. Then change the `alt` in `web/contact/index.html`. Never write the address itself in
  a file of the project. `.email` in `contact.css` sets the picture on the line of the text around it, and in dark
  mode turns its black into the text's colour with `filter: invert(0.91)`.
- **The landing page's middle** is the grid `.centre` in `web/landing.css`, three rows over the whole screen: the
  logo at the foot of the first, the intro line in the second and the buttons at the top of the third. The two outer
  rows are always as tall as each other, so the intro line stays at the centre of the screen (Req. 11).
  The header and the tagline lie above that grid (`z-index: 1`), so nothing covers their text, which axe-core
  needs to judge its contrast (Test 93).
- **The logo** is kept once, in `web/logo.svg`, as the symbol `#logo`: the path `#mono` drawn first in white with a
  thick outline, then over it in the colour of whatever draws it. Each page draws it with
  `<svg viewBox="0 0 540 540"><use href="logo.svg#logo"/></svg>` (`../logo.svg` from a folder), in `--navy` through
  `fill: currentColor`, so it changes with light and dark mode. The file draws it in navy too, as the icon in the
  browser's tab.
- **No scrolling.** The landing and contact pages must fit every screen (Rule 29). The contact page's message box
  shrinks to fit, and the intro line's size follows the screen's width. Test 90 tries five screen sizes, and
  Test 39 the message box dragged as tall as it goes.
- **The intro line's words** are the `<span>`s inside `<span class="words">` in `web/index.html`. The word shown has
  the class `on`; the first has it to begin with. Every 2.6 seconds (`turnMs`), `src/landing.ts` takes `on` from
  every word, waits as long as the fade lasts (`fadeMs`, read from the words' style), and gives `on` to the next
  word alone. The timer alone decides, not the end of the fade, which a tab in the background never runs (Test 63).
  The fade itself is the `transition` in `web/landing.css`. All the words share one cell of a grid, aligned right, so the line keeps the width of the longest
  word and does not move. To add a word, add a `<span>`, and the word to
  `adjectives` in `tests/browser/landing.spec.ts`, after Requirement 10 is changed to list it. A device set to
  reduce motion sees the first word only.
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
  seven that start with `--rain` in `web/landing.css`; the script reads them, so each must be written as
  `#rrggbb`. The glow is drawn small, 7 pixels a sign (`glowPitch`), and stretched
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
  More or less glow: the strengths of `glowLook`. Other colours: the `--rain` colours in `web/landing.css`. The
  black behind the rain: `--bg` there. Then run `npm start` and look at the landing page. Tests 60 to 62 check
  only that it is green, never behind the parts, and absent with reduced motion; how it looks is seen by eye.
- **The 14 kB limit.** Everything the landing page loads, gzipped, must add up to at most 14 kB (Rule 28). It is about
  11.5 kB, `logo.svg` and `glyphs.svg` included; the glyph sheet is 4.6 kB of it. Test 64 measures it.

### The catalogue

Nobody writes the catalogue: the server makes it from GitHub and the settings, and the portfolio page asks for it at
`/api/catalogue`. `server/github.json`, the settings, is the part kept by hand: `account`, the GitHub account;
`hidden`, the names of repositories to leave out; `codeGraph`, the address of the code graph; `colours`, the
colour GitHub gives each language, such as `"Python": "#3572A5"`; and `frameworks` and `technologies`, the topics
shown as tags, each with its spelling, such as `"nodejs": "Node.js"`. The server checks the settings when it starts
(`parseSettings`), and a wrong field stops it with the field's name.

- **The projects** are the account's public repositories that are not forks and not in `hidden` (`shown` in
  `server/sync.ts`). `synced` reads them from GitHub's API, `https://api.github.com/users/<account>/repos`, which needs
  no token, as the server starts and then when what it has is a day old. A project's name, description, address and date
  of the last push are GitHub's. Its tags are its languages with at least 5% of its lines, at most 3, the largest
  first (`tagsOf` in `src/portfolio/catalogue.ts`), and those of its topics that `frameworks` and `technologies`
  spell, as they spell them (`spelled`); other topics are left out.
- **The lines** of a project are counted by the counter, `repo-kloc-counter`, which the server loads from the folder
  that `KLOC_COUNTER` in `server/.env` names (`klocCounter`). The KLOC are those counts in thousands. Counting takes
  many requests, and GitHub allows a server without a token 60 an hour, so a project is counted again only after a push
  to its repository (`entryOf`). The counting runs behind the answers: the page gets the projects at once, a project not
  yet counted with 0 lines, and its count once it is done (`countAll`). Without `KLOC_COUNTER` nothing is counted: the
  projects show 0.0 KLOC and the pie chart is empty, but each keeps its main language as its tag (`tagged`), and a
  language without lines has no slice. If every project shows 0.0 KLOC, set `KLOC_COUNTER` in `server/.env` and restart
  the server. The counter gives one total for a repository, and is used as it is. With each count the server also
  asks GitHub for the repository's languages, `https://api.github.com/repos/<account>/<repo>/languages`, the bytes of
  each, and `splitLines` shares the total out by them; the largest takes what rounding leaves, so the total stays the
  counter's. A repository for which GitHub names no languages gets the total under its main language, and one
  without a main language shows 0.0 KLOC. A project counted before 2026-12-03 has all its lines under its main
  language until its next push; to count every project again at once, delete the catalogue file and restart the
  server, which costs about 3 requests per project.
- **Kept over a restart.** The server writes what it read, and each count, to the catalogue file (`fileStore`),
  and starts from it the next time, so a restart costs GitHub no requests and the page waits for nothing. The file
  is `server/catalogue.json`, which Git leaves out, or the one `CATALOGUE_FILE` in `server/.env` names. A count
  that a restart cut off is done after it (`synced`).
- **When GitHub cannot be reached**, or answers with something else than repositories, the server keeps the catalogue
  it has, and the server's console says why. With none yet, the page says "The projects could not be loaded."
- **The page** checks the catalogue it gets (`parseCatalogue` in `src/portfolio/catalogue.ts`); a wrong field stops
  it with the same message, and the browser's console names the field.

- **A language's tag is its name and its icon** in Browse, such as "JavaScript" and its logo in colour, an `<img>` of
  `languages.svg#<id>` with an empty `alt`, as the name is beside it. `web/portfolio/languages.svg` holds the logos of
  Devicon 2.16.0 (MIT, its licence in the file's `<desc>`) side by side, 128 units apart, each behind a
  `<view id="..." viewBox="<x> 0 128 128">` that shows it alone; inside each logo, every `id` starts with the view's
  id, so that no two logos share one. Rust's black logo turns white in dark mode by the file's own `<style>`.
  `languageIcons` in `src/portfolio/portfolio.ts` names the view of each language; a language without one keeps its
  name as its tag. To add one, take `icons/<name>/<name>-original.svg` from github.com/devicons/devicon at v2.16.0,
  put its insides in a new `<svg x="<x>" width="128" height="128" viewBox="0 0 128 128">` after the last, with its
  `<view>`, its ids prefixed, and the root `viewBox` widened by 128; then add the language and the id to
  `languageIcons`, spelt as GitHub spells the language.
- **Browse lists only projects of 0.5 KLOC or more** (`leastLines` in `src/portfolio/browse.ts`), sorted by
  Size to begin with (`firstView`, which also sets the Sort by menu). Overview counts every project.
- **Search** keeps the projects with a tag that starts with what was typed, or has a word that does: `js` finds
  `Node.js`, `pyth` finds `Python`. Case does not matter.
- **Filters** keep a project that has any chosen tag of a kind, and that for every kind something is chosen in: Python
  or TypeScript, and Node.js.
- **The pie chart** names the five languages with the most lines and puts the rest together as "Other", so that it
  stays readable; with six languages or fewer, it names them all (`slices` in `overview.ts`). Each slice, and its
  square in the legend, has its language's colour from `colours`; Other, and a language without a colour there,
  the muted grey (`colourOf`).
- **The commit graph** is GitHub's contribution graph of the account, as on its profile: a square for each day of the
  last year, a column for each week from Sunday at the top, in GitHub's five shades of green. GitHub chooses each
  day's shade, by how many contributions it has: commits, pull requests, issues and reviews. The page asks the
  website's server for it, at `/api/commit-graph`, when the page opens and again every 5 minutes. The
  server reads it at most once a day (`refreshed` in `server/github.ts`) from the page that GitHub's profile draws it
  from, `https://github.com/users/<account>/contributions`, which needs no token. From each day's square there it takes
  the date and the shade, from the hidden text beside it the count, such as "3 contributions on November 23rd.", and
  `calendar.ts` checks what it found. While GitHub cannot be reached, the server keeps the last graph it read.
- **The commit graph of Forgejo**, below GitHub's, is drawn the same way from Forgejo's heatmap of the account,
  `<FORGEJO_URL>/api/v1/users/<account>/heatmap`, a count for every quarter of an hour with activity. The server,
  `heatmapCalendar` in `server/forgejo.ts`, adds them up by day (in UTC) over the last 53 weeks, and gives each day a
  shade by its share of the busiest day: a quarter or less the lightest, more than three quarters the darkest. It
  serves them at `/api/forgejo-graph`, in the same shape as GitHub's. Its card, `.forgejo` in `overview-tab.css`, sets
  `--g0` to `--g4` to Forgejo's own oranges in each mode, taken from Forgejo's theme: four of the five shades of its
  heatmap, `--color-primary-light-4`, `-light-2`, `--color-primary` and `-dark-4`, and its empty day.
- **The code graph** shows the lines added and removed each day of the last month, as the picture
  `profile-card-dark.svg` on the account's profile on GitHub has them; a job in the profile's repository draws that
  picture. The server fetches it from the address `codeGraph` in the settings, at most once an hour, and reads its
  days (`codeDaysIn` in `server/github.ts`): each bar's tip, such as "2026-11-29: +8,102 additions", gives a day's
  lines, and the first bar's place on the axis, the first `<line>`, with "Last 31 days", gives the first day. It
  serves them at `/api/code-graph` as `{"days": [{"date", "added", "removed"}]}`, every day of the period, and
  `parseCodeDays` in `overview.ts` checks them. The page draws them (`codeGraph` in `charts.ts`): a green bar up for
  the lines added and a red bar down for those removed, each half scaled to its largest day. If the job changes how
  it draws the picture, the server's console says "The code graph has no days." or "has no bars."; open the picture
  in a browser, see how a bar is written there now, and change `codeDaysIn` and the picture in Test 29 to match.
- **Fresh enough.** The server asks GitHub for the commit graph, the code graph and the projects, and Forgejo for its
  commit graph, as it starts (`fromSource` in `server/app.ts`), serves what it has at once, and asks again in the
  background when a day has passed for GitHub's commit graph and the projects, an hour for the code graph and
  Forgejo's commit graph (`refreshed`). The page asks for the
  commit graph and the code graph as it opens, not when Overview is chosen, so the tab is ready when it is opened.

### The server

`npm start` builds the pages and serves them at http://127.0.0.1:3000/. Open the website there, not as files nor
through a server of files only, such as VS Code's Live Server: the projects, the graphs and the contact form ask this
server, which those do not run, and they say they could not load or send. To send the contact form's messages, copy
`server/.env.example` to `server/.env` and fill in `RESEND_API_KEY` (from resend.com), `MAIL_TO` (where messages go)
and `MAIL_FROM` (a sender on a domain Resend has verified). Without them the form answers "The contact form is not set
up yet." Git leaves `server/.env` out; never commit it.

To have the projects' lines counted, clone the counter once next to the project's folder, with
`git clone https://github.com/cnordenb/repo-kloc-counter` in the folder above, and set
`KLOC_COUNTER=../repo-kloc-counter` in `server/.env`. The projects and their KLOC are kept in
`server/catalogue.json`; to keep them elsewhere, as on the Pi, set `CATALOGUE_FILE`, such as
`/var/lib/portfolioshowoff/catalogue.json`; see [The catalogue](#the-catalogue).

The commit graph needs no setting. If the Overview tab says "The commits could not be loaded from GitHub.", the
server's console says why. `GitHub answered 404.` means that GitHub has no such account: check `account` in
`server/github.json`. `GitHub answered 403.` or `429.` means that the hour's 60 requests are used up: wait an hour.
`The commit graph has no weeks.` (or days, date, count, level) means that GitHub has changed its page: open
`https://github.com/users/<account>/contributions` in a browser, see how a day is written there now, and change
`server/github.ts` and the page in Test 21 (`githubPage` in `tests/unit/server.test.ts`) to match.

Forgejo's commit graph needs `FORGEJO_URL` in `server/.env`, Forgejo's address without a `/` at the end, such as
`http://127.0.0.1:3002` on the Pi. Without it, Overview says "The commits could not be loaded from Forgejo." Forgejo
shows the activity in private repositories only to a token of the account: make one in Forgejo under Settings,
Applications, with read access to user, and set it as `FORGEJO_TOKEN`. Without a token, Forgejo answers with the
public repositories' activity only, and the graph of an account whose repositories are all private stays empty.

On a server on the internet, run it behind a web server such as nginx that forwards to `127.0.0.1:3000`. The server
limits each address to 3 messages a day, the day as it is in Helsinki (Req. 35). It takes the address from the
last entry of `X-Forwarded-For`, so the proxy must add the visitor's address there, as nginx does with
`proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;`. Without it, every visitor shares the proxy's address
and one visitor's three messages stop everyone's.

### Tests

Run all the tests with `npm test`. GitHub runs them on every push and pull request; a green tick in the
repository's **Actions** tab means they all passed. `npm test` runs, in order:

1. `npm run check`: the type checker, over the server, the pages' TypeScript and the tests.
2. `npm run test:unit`: the unit tests in `tests/unit/`, Tests 1 to 32. Those of the server fake Resend's and
   GitHub's answers.
3. `npm run test:browser`: the browser tests in `tests/browser/`, Tests 33 to 95. Playwright builds the pages, starts
   the server on port 4173 and opens Chromium. `fixtures.ts` holds the data they use instead of the real catalogue,
   commit graph and code graph, so they never ask GitHub. `site.spec.ts` ends with the accessibility tests,
   Tests 93 to 95, which run axe-core on each page for WCAG 2.2 AA (Rule 38). `brand-logo.svg` is a copy of
   nordenbrink.fi/brand/logo.svg, which Test 43 compares the logo with.
4. `npm run test:maintainability`: the maintainability tests in `tests/maintainability/`, Tests 96 to 99.

`TESTS.md` lists every test with its purpose. `npm run coverage` measures which code the unit and browser tests run,
into `coverage/lcov.info`.

GitHub also runs `.github/scripts/check-rules.sh`, which checks what a script can check without knowing the language of
the code: that no folder holds too many files, that no two files share a name, that no line or file of code is too long,
that the development log keeps its form, that `TESTS.md` numbers its tests 1, 2, 3 and so on, and that every
requirement contains "will" (Rule 35). Run it yourself before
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
