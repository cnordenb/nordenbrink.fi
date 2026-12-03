# Development log, part 4

- [2026-12-03](#2026-12-03)

Part 4 of the development log. It follows [part 3](DEVLOG3.md). The decisions made in the log are listed in
[DECISIONS.md](../DECISIONS.md).

## 2026-12-03

### 09:33:33: Forgejo on PostgreSQL on the Pi, installed

#### What changed

- **Why.** Forgejo was installed on the Pi, following `DEPLOYMENT.md`, and three of its steps did not work as
  written. Its database was chosen to be PostgreSQL rather than SQLite, as another program is to run on the Pi with
  PostgreSQL, so one database server serves both.
- **PostgreSQL.** Version 17 from `apt`, with a role and a database `forgejo`, the database made from `template0` in
  UTF-8 with the locale `C.UTF-8`. `conf.d/pi.conf` sets `listen_addresses = 'localhost'`, so that Forgejo reaches it
  at `127.0.0.1:5432` with a password and nothing outside the Pi does, `shared_buffers = 64MB`,
  `max_connections = 20` and `max_wal_size = 256MB`. Forgejo's service starts after it. Forgejo's nightly dump holds
  the database as before.
- **Mended in the steps.** Forgejo's service waits for a sign that Forgejo is ready, which it gives only once it is
  installed, so systemd stopped it after 90 seconds: the service is now `Type=simple`. `app.ini`, written with `sudo`,
  belonged to `root`, so the installer could not save to it: it is now handed to `git` before the install. The Pi's
  firewall dropped port 3002 while ping and SSH passed: the step names the `ufw` rules for the home network and
  WireGuard.
- **Installed.** Forgejo 17.0.2 runs on the Pi at port 3002, with the base URL of the Pi's address on the home
  network, self-registration off and one administrator.
- **Documents.** `DEPLOYMENT.md`: what the Pi runs, and steps 2 to 5 of Forgejo on the Pi. `DECISIONS.md`.
- **Tests.** 96, as before; no code changed.

#### Not done

- **Memory on the Pi** with PostgreSQL beside Forgejo and the website was not measured.
- The repository is not on Forgejo yet, nor its push mirror to GitHub; the runner and the backups are not set up.

### 11:27:22: the runner and the backups set up, and their steps written out in full

#### What changed

- **Why.** The steps of `DEPLOYMENT.md` for Forgejo, the runner and the backups were too short to follow without
  help: several left out where to click, what to type, what is shown afterwards, and what an error means.
- **Set up.** The repository is on Forgejo, with `origin` pointing there and GitHub kept as `github`; Forgejo copies
  each push to GitHub. The runner runs in WSL's Ubuntu with the label `pc`, started at log on by Task Scheduler, and
  took its first job. The Pi makes a backup each night at 03:30; one made by hand held the repositories, the
  PostgreSQL database and `app.ini` in 2.6 MB.
- **Mended in the steps.** The GitHub token needs Workflows besides Contents, or GitHub refuses commits that change
  `.github/workflows/`. `labels` in the runner's settings must stay two spaces in, or the runner has no label and
  takes no job. Ubuntu needs `apt update` before installing, and its own Node.js before `npx`, which is otherwise
  Windows' one. The backup is made on the SD card rather than in `/tmp`. The Pi takes no passwords over SSH, so the
  copy to the PC has a key of its own, without a passphrase.
- **Documents.** `DEPLOYMENT.md`: Forgejo on the Pi, steps 4 to 8, now split into the service, the firewall, the
  installer, the repository and the copy to GitHub; the runner on this PC, every step, with each tab of Task
  Scheduler; backups on this PC, every step, with the PC's key, each tab of Task Scheduler, and the copy of `.env`.
- **Answers.** Of the questions of 14:20:10, in
  [releases through Forgejo on the 32-bit Pi, tested on this PC](DEVLOG3.md#142010-releases-through-forgejo-on-the-32-bit-pi-tested-on-this-pc):
  the files over Rule 14 left the main folder (1); the rule check passes.
- **Tests.** 96, as before; no code changed.

#### Not done

- **No release has gone live yet.** The outcome of the runner's first job was not seen.
- **The copy to the PC** and the copy of `.env` were not run; nor has cron made a backup at 03:30 yet.
- **Memory on the Pi** with PostgreSQL beside Forgejo and the website was not measured.
- The question on Node.js 22 on the Pi, 2 of 14:20:10, is still open.

### 12:58:17: Test 26 restarts only after the save, and so passes on the runner too

#### What changed

- **Why.** The runner's first release stopped at the tests: Test 26 found that GitHub was asked twice, not once. It
  passed every time on Windows, but failed in WSL's Ubuntu.
- **The cause.** Test 26 made a new `synced`, with a new `fileStore`, on each try of `eventually`, and each read
  `kept.json` at once. The instance before it could at that moment be writing the counted lines into the same file.
  `writeFile` empties the file before it writes, so a read in between found nothing kept, and asked GitHub again.
  The test thus restarted the website in the middle of a save, rather than after it.
- **Test 26.** The first instance now runs until it has the counted lines, which it has only once their save is
  done; then a second instance, the restart, reads the file. What it checks is unchanged.
- **Tests.** 96, as before; Test 26 changed, on the same lines of `tests/unit/server.test.ts`.
- **Checked.** All 96 tests passed, and Test 26 alone 20 times in a row. With `fileStore` made to forget the file,
  Test 26 failed with 2 calls for 1, as on the runner; that change was undone. The rule check passed.

#### Not done

- The new Test 26 was not run in WSL; the next push shows whether the release passes there.
- A save that is cut off halfway, as by a power cut, still leaves `kept.json` broken; the website then asks GitHub
  again once, which was left as it is.

### 13:08:59: the contact page's first line fits a phone in any sans-serif font

#### What changed

- **Why.** The runner's release stopped at the tests again: Test 87 found that the contact page scrolled on a phone.
  It passed on Windows. Test 26, mended at 12:58:17, passed on the runner this time.
- **The cause.** The line "Send a message from here or email me at", with the email picture, was kept on one line
  (`white-space: nowrap`) at `3.4vw`. In WSL's Ubuntu, `system-ui` is DejaVu Sans, which is wider than Segoe UI: the
  line ended at 391 px on a screen 360 px wide. On Windows it needed 337 px of the 320 px between the paddings, and so
  already ran 17 px into the right padding, which no test sees.
- **`.lede` in `web/contact/contact.css`.** The line may now break, and its size is `min(1rem, 3.2vw)`, was
  `min(1rem, 3.4vw)`. With Segoe UI it stays one line at every width, now inside the paddings; with a wider font,
  as on many Linux desktops, the email picture goes to a second line instead of making the page scroll.
- **Tests.** 96, as before; none changed. Test 87 already covers this.
- **Checked.** Test 87 failed in a copy of the project in WSL's Ubuntu, as on the runner, and passed there after the
  change. All 96 tests passed on Windows and in WSL. On Windows, the line was measured as one line at 360, 480 and
  640 px wide, the email picture ending at 337 px of 340 at 360. The rule check passed.
- **Documents.** `DECISIONS.md`.

#### Not done

- The release was not run on the runner again; the next push shows whether it passes there.
- The contact page was not looked at by hand on a real phone, only measured in Chromium.

### 13:41:41: Browse aligned left again, language icons as tags, and Forgejo's commit graph in Overview

#### What changed

- **Browse was right-aligned.** Each project's name, KLOC, description and date stood at the right of the list, the
  tags at the left. The stack's count in Overview had the class `projects`, the same as Browse's list, so
  `.projects { text-align: right }` in `web/portfolio/overview-tab.css` reached Browse too. The count is now
  `stack-count`, in `src/portfolio/portfolio.ts` and the style sheet.
- **Language icons.** In Browse, a language's tag is its language icon, 18 px, in the tags' muted colour, from the
  new `web/portfolio/languages.svg`: one `<symbol>` for each of the 10 languages of the settings, taken from Simple
  Icons 15.22.0 (CC0). `languageIcons` in `portfolio.ts` names each language's icon; the language's name stays in
  the tag, hidden for screen readers and as its tooltip, so search, filters and Requirement 56 are unchanged. A
  language without an icon keeps its name as its tag; frameworks and technologies keep theirs.
- **Forgejo's commit graph.** The new `server/forgejo.ts` reads Forgejo's heatmap of the account,
  `/api/v1/users/<account>/heatmap`, with `FORGEJO_TOKEN` when it is set, and `heatmapCalendar` turns it into the
  commit graph's shape: the counts added up by day in UTC over 53 weeks, each day shaded by its share of the busiest.
  `server/app.ts` serves it at `/api/forgejo-graph`, read at most once an hour; `fromGitHub` is now `fromSource`, which
  names the source in its error. `FORGEJO_URL` in `server/.env` turns it on. Overview has the card "Commits on
  Forgejo" under GitHub's, now captioned "Commits on GitHub".
- **Overview's height.** The commit graphs' rows give way when the screen is low, from their natural height, which
  `.commits .graph` computes from the card's width; `commitGraph` in `src/portfolio/charts.ts` now takes the box's
  height too and shrinks the squares to fit it, and the graphs are centred. The code graph takes the height left, at
  least 8rem, as before. At 1366 x 768 the commit graphs are 90 px high, the code graph 68 px; at 2540 x 1235 all keep
  their full size.
- **Tests.** 97, up from 96: Test 86 checks that each project's name and description start at the list's left edge.
  Tests 86 to 96 became 87 to 97. `tests/unit/server.test.ts` gives the app an empty Forgejo graph.
- **Checked.** Test 86 failed before the fix, the texts 945 to 1009 px from the edge, and passed after it. All 97
  tests passed. Browse and Overview were looked at in screenshots, dark and light, at 2540 x 1235 and 1366 x 768,
  and Overview measured at seven sizes: it fits without scrolling from 768 px wide. `heatmapCalendar` was tried by
  hand on a sample: 53 weeks from Sunday, a day's entries added up, an entry older than a year left out. dryer found
  no duplicates. crapper: the functions of `server/forgejo.ts` are under 10, at most 6. The rule check passed.
- **Documents.** `TESTS.md`: Test 86, and Tests 87 to 97 renumbered. `MAINTAINER.md`: the files, the diagram,
  Overview's rows, the language icons, Forgejo's commit graph, `fromSource`, and `FORGEJO_URL` and `FORGEJO_TOKEN`.
  `TERMINOLOGY.md`: language icon, Forgejo's commit graph. `DEPLOYMENT.md`: the two settings in the Pi's `.env`.
  `server/.env.example`. `DECISIONS.md`.

#### Not done

- **No test covers the language icons or Forgejo's commit graph**, as no requirement asks for them (Rule 25); see
  question 1. So crapper finds `server/forgejo.ts` without coverage, and mutator was not run on it: every mutant would
  survive. Made by hand, a commit graph that ignores its box's height still passed Test 85, which serves GitHub's
  graph only, and in which a too tall graph scrolls inside its own box; that change was undone.
- **Forgejo's commit graph is empty for now.** Forgejo answered `[]` without a token, as this repository is private.
  Neither `FORGEJO_URL` nor `FORGEJO_TOKEN` is set on the Pi, and no token has been made.
- **Days are counted in UTC**, not in Helsinki time: activity between midnight and 02:00 or 03:00 in Helsinki counts
  for the day before.
- **The code graph's labels touch** at its least height, 8rem, as at 1366 x 768: `0` and the lowest figure run into
  each other. It was so before this change.
- **The top and bottom bars** are at most 72rem wide and the portfolio page's box 105.5rem, so on a wide screen the
  logo stands about 320 px right of the box's left edge, and the link to GitHub left of its right edge; see question 2.

#### Questions

1. **Requirements for the new parts.** Neither the language icons nor Forgejo's commit graph is in `REQUIREMENTS.md`,
   so no test may cover them (Rule 25). Proposal, to add: "66. Overview will have the account's commit graph on
   Forgejo, under the one on GitHub." and "67. Browse will show a language's icon as its tag, for each language the
   settings give an icon." Then a test for each, and one that both commit graphs fit Overview on a laptop.
2. **The bars on a wide screen.** The top and bottom bars of the portfolio page are at most 72rem wide, its box
   105.5rem since 2026-11-30, so on a wide screen the logo and the link to GitHub do not line up with the box. Should
   the bars be as wide as the box? Proposal: yes, on the portfolio page only, as the contact page's box is narrower.
3. **The icons' colour.** The icons are in the tags' muted grey. In the language colours they would match the pie
   chart, but C's `#555555` on the dark background has a contrast of about 2.4:1, under the 3:1 WCAG 2.2 AA asks of
   such a graphic (Rule 38). Proposal: keep them grey.

### 13:52:21: the languages' own logos, in colour

#### What changed

- **Answers.** Of the questions of 13:41:41, in
  [Browse aligned left again, language icons as tags, and Forgejo's commit graph in
  Overview](#134141-browse-aligned-left-again-language-icons-as-tags-and-forgejos-commit-graph-in-overview): the
  language icons are the languages' own logos in their colours, not grey marks (3).
- **The logos.** `web/portfolio/languages.svg` now holds the 10 logos of Devicon 2.16.0 (MIT, its licence in the
  file's `<desc>`): C's white C on a blue hexagon, C++, JavaScript, TypeScript, CSS, HTML, Python, Kotlin, Rust and
  Go's cyan wordmark. Devicon's latest C, of 2.17.0 and later, is a plain grey C, hence 2.16.0. The logos stand side
  by side, each behind a `<view>` of the language's id, and every `id` inside a logo starts with that id, so that
  Python's and Kotlin's gradients stay apart. Rust's black logo turns white in dark mode by the file's own
  `<style>`. Before, Simple Icons' one-colour marks, drawn with `<use>`.
- **The tag.** `tagOf` in `src/portfolio/portfolio.ts` draws the logo as an `<img>` of `languages.svg#<id>` with an
  empty `alt`, since the tag's hidden text already names the language; `.tag.icon img` in
  `web/portfolio/portfolio.css` makes it 18 px. An `<img>` keeps the gradients, which `<use>` of another file may lose.
- **Tests.** 97, as before; none changed.
- **Checked.** All 10 logos were looked at side by side in dark and light mode, and Browse's list in dark mode.
  Without the logo's empty `alt`, Test 92 failed, naming Python's, TypeScript's and CSS's logos as `image-alt`; it
  was put back. The tests of the portfolio and the website passed, 30, and the rule check. crapper: `tagOf` 3.
- **Correction.** The check by hand in the section of 13:41:41, a commit graph that ignores its box's height, ran
  without a build: Playwright used a server already running on port 4173 and so did not build the pages. Made again
  with `npm run build` first, it still passed Test 85, as that section says.
- **Documents.** `MAINTAINER.md`: the language icons, and how to add one. `TERMINOLOGY.md`: language icon.
  `DECISIONS.md`.

#### Not done

- **Go's logo is small:** its wordmark is wide, and in an 18 px square it is about 6 px high.
- **Forgejo's commit graph** is still empty: `FORGEJO_URL` and `FORGEJO_TOKEN` are set neither on this PC nor on the
  Pi, no token has been made, and the website does not yet run on the Pi.
- The questions 1 and 2 of 13:41:41, on the requirements for the new parts and the bars on a wide screen, are open.

### 14:35:10: up to three languages a project, named beside their logos, and Forgejo's own oranges

#### What changed

- **Why.** Some language icons were hard to make out alone; a project of several languages showed only its main one;
  and Forgejo's commit graph was in GitHub's greens, while Forgejo's own heatmap is orange.
- **Name and icon.** A language's tag in Browse is again its name, with its language icon after it, as "JavaScript"
  and its logo: `tagOf` in `src/portfolio/portfolio.ts` writes the name into the tag and adds the `<img>`, whose `alt`
  stays empty. The hidden copy of the name and the tooltip were taken out. `.tag.icon` in `portfolio.css` keeps the
  tag's border and padding, and the logo is 0.875rem, beside the name.
- **Lines per language.** The counter gives one total a repository. With each count the server now asks GitHub for
  the repository's languages (`languageBytes` in `server/sync.ts`), and `splitLines` shares the total out by GitHub's
  bytes per language, the largest taking what rounding leaves, so the total is still the counter's. Where GitHub names
  no languages, the total stays under the main language. This costs one request more per count.
- **Up to three languages.** `tagsOf` in `src/portfolio/catalogue.ts` gives a project's languages with at least 5% of
  its lines, at most 3, the largest first. Tried on three of the account's repositories: civeditor gives C;
  frcp-desktop C++ only, as C, Python and the rest are each under 1%; aoe2vils.net JavaScript, CSS and HTML.
- **Forgejo's oranges.** The shades of the commit graphs are now the variables `--g0` to `--g4`. The card of
  Forgejo's commit graph has the class `forgejo`, which sets them to the colours of Forgejo's theme in each mode, read
  from the Forgejo server's `theme-forgejo-auto.css` and its heatmap's script: `--color-primary-light-4`, `-light-2`,
  `--color-primary` and `-dark-4`, and `--color-secondary-alpha-60` for an empty day. Forgejo's heatmap has five
  shades and the graph four levels, so `-dark-2` is left out. The card has the "Less ... More" key, as GitHub's has.
- **Tests.** 97, as before. Test 27 gets a made-up answer from GitHub's languages, as the server now asks for them;
  what it checks is unchanged.
- **Checked.** All 97 tests passed, after `npm run build`, with no server left on port 4173. With the settings of
  `server/.env`, Forgejo's commit graph showed its 7 contributions in orange in both modes, like Forgejo's own, and
  Browse showed each language's name beside its logo. crapper: every new function under CRAP 5. mutator on
  `server/sync.ts` and `src/portfolio/catalogue.ts`: 10 mutants of `splitLines` and 1 of `tagsOf`'s order survive,
  see "Not done".
- **Documents.** `MAINTAINER.md`: the catalogue's tags and lines, the language icon beside the name, Forgejo's
  colours. `TERMINOLOGY.md`: "language icon". `TESTS.md`: the lines of Tests 27 to 32. `DECISIONS.md`.
- **Replaced.** The language icon alone as the tag, from
  [the languages' own logos in colour](#135221-the-languages-own-logos-in-colour); all of a project's lines under its
  main language, from
  [tags from the languages, the counter used as it is](DEVLOG2.md#202129-tags-from-the-languages-the-counter-used-as-it-is-and-rule-31-reworded).

#### Not done

- **No test of the split or of the three tags.** Requirement 44 names the main language as a project's tag, and
  Requirement 45 nothing on lines per language; Rule 25 allows a test only for a requirement, a rule or a regression,
  so none was written, and the survivors of mutator stay until question 1 is answered.
- Projects counted before this change keep all their lines under the main language until their next push, or until
  the catalogue file is deleted and the server restarted.
- The correction of 13:52:21's "Not done": `FORGEJO_URL` and `FORGEJO_TOKEN` are now set on this PC; on the Pi they
  are still not, and the website does not yet run there.
- The questions 1 and 2 of 13:41:41 are open.

#### Questions

1. **Requirement 44 and the three languages.** Requirement 44 says "A project's tag will be the main language GitHub
   names for its repository"; up to three languages are now shown, each with at least 5% of the repository's lines.
   Proposal: Requirement 44 reads "A project's language tags will be its languages that have at least 5% of its lines,
   at most three, the largest first", and a new requirement "A project's lines will be shared between its languages by
   GitHub's bytes per language". Then Test 28 can check a project of several languages.

### 15:44:42: Rust as the search bar's example, and the website live

#### What changed

- **Why.** No project is in Python, so "Python" as the search bar's example finds nothing.
- **The search bar** reads "Search by tech or skill, eg. "Rust" or "CI/CD"" (`web/portfolio/index.html`).
- **The website is live.** nginx on the Pi sends every address to the server on port 3001, and what it answers 404
  to the old folder, `/var/www/html`; only `/api/contact` still goes to the contact server. No file of the old
  folder shares a name with the new website but `index.html`.
- **The server on the Pi** did not start: the service named the placeholder `<node>` as its program, and Node.js
  from fnm has a path that lasts one login. Node.js was copied to `/usr/local/bin/node`, which the service now names.
- **The contact server** takes a message without an email address, refuses a name with line breaks or angle
  brackets, and allows 3 messages a day from one address, the day as in Helsinki, from the last entry of
  `X-Forwarded-For`, as the server does. Its `server.js` was changed on the Pi, not in this repository.
- **Tests.** 97, as before. Test 68 checks the new text.
- **Checked.** Test 68 failed on the old text, naming both, and passed on the new. The contact server was run on
  this PC against a made-up Resend: a message without an address went out with no reply-to, and the fourth from one
  address was refused, even with another address put before it in `X-Forwarded-For`.
- **Documents.** `TESTS.md`: Test 68. `DEPLOYMENT.md`: the state of each part; Node.js copied to `/usr/local/bin`,
  and the service naming it. `DECISIONS.md`.

#### Not done

- The changed contact server is not in the old website's repository, which is in the middle of a merge.
- The contact server still runs Node.js from fnm's folder, which a removal of v22.23.0 would stop.
- The questions of 13:41:41 and of 14:35:10 are open.

#### Questions

1. **Requirement 47.** It words the search bar as "Search by tech or skill, eg. "Python" or "CI/CD"", and the
   page now reads "Rust" instead of "Python". Proposal: Requirement 47 reads "Browse will have a search bar that
   reads "Search by tech or skill, eg. "Rust" or "CI/CD"" while it is empty."

### 15:58:37: the intro line's word turned by the timer alone

#### What changed

- **Why.** On the live landing page the intro line's adjective was seen to vanish, and at other times two adjectives
  were seen on top of each other, after the tab had been in the background. The next word was shown only when the
  last one's fade ended, at its `transitionend`, while a timer of its own took the word away every 2.6 seconds. A tab
  in the background runs no fade, so no `transitionend` came, and no word was shown again; when the tab came back,
  the timer and the late events were out of step.
- **The intro line.** `rotate` in `src/landing.ts` no longer listens for `transitionend`. Every 2.6 seconds it takes
  `on` from every word, waits as long as the fade lasts, `fadeMs`, read from the words' `transition-duration`, so
  that the length is set only in `web/landing.css`, and then gives `on` to the next word alone. At most one word is
  ever shown, and a fade that does not run cannot stop the turning.
- **Tests.** 98, up from 97. Test 63 is new, a regression test: with the fade switched off, as in a tab in the
  background, two turns show "Secure" alone. Test 54 also checks that no other word is shown while the word fades
  out, which it did not before. The tests from the old Test 63 on are one number higher: 64 to 98.
- **Checked.** All 98 tests passed. On the old `src/landing.ts`, Test 63 failed, showing no word after the first turn.
  Two breakages were tried by hand and undone: the next word given `on` at once, and the old word not faded out
  first; Test 54 passed on both before it was changed, and failed on both after.
- **Documents.** The log's part 4, `DEVLOG4.md`, started, as this section would have taken part 3 past 1000 lines;
  the day 2026-12-03 moved into it whole, and the links to its sections in `DECISIONS.md` were mended. `TESTS.md`:
  Test 63, Test 54's purpose, and the numbers of Tests 64 to 98. `MAINTAINER.md`: the intro line's words, and the
  numbers of the tests. `DECISIONS.md`: the numbers of the tests.

#### Not done

- The fix was not tried in a real tab left in the background on the live website; it goes live with the next push.
- The questions of 13:41:41, 14:35:10 and 15:44:42 are open.
