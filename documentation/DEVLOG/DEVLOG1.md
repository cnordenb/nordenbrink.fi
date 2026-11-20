# Development log, part 1

Part 1 of the development log. The decisions made in the log are listed in [DECISIONS.md](../DECISIONS.md). It goes on
in [part 2](DEVLOG2.md).

- [2026-11-10](#2026-11-10)
- [2026-11-17](#2026-11-17)

## 2026-11-10

### 12:08:36: the project set up from the template

#### What changed

- **The project.** portfolioshowoff is a portfolio website for a software engineer, with a landing page, a portfolio
  page to browse and sum up the projects, and a contact page, for anyone who wants to see the work and get in touch.
  Its name is that of its repository on GitHub, `cnordenb/portfolioshowoff`.
- **Placeholders filled in.** `PROJECT_NAME` and `REPO_NAME` as `portfolioshowoff`, `GITHUB_OWNER` as
  `cnordenb`, `PROJECT_DESCRIPTION` as above, `CHIEF_DEVELOPER` as the name `LICENSE` already held,
  `AI_MODEL` as the model named in the Acknowledgements of `README.md`, and `LANGUAGE` as TypeScript, which
  Rule 5 now settles. They were filled in `README.md`, `AGENTS.md`, `RULES.md` (Rules 1 and 2), `TESTS.md`,
  `MAINTAINER.md` (its title), `.github/ISSUE_TEMPLATE/config.yml` and `.github/ISSUE_TEMPLATE/feature_request.md`.
- **README.md.** The template's note at its top was deleted, with the two lines that marked it. The
  language badge reads TypeScript.
- **LICENSE.** Left as it was: it already held 2026 and the chief developer's name.
- **Checked.** `bash .github/scripts/check-rules.sh` passed, and listed under `todo` the placeholders named below.
- **Documents.** `DECISIONS.md`: the project's name and description, the name in Rule 2, the language of the badge,
  and the limit of 100 tests.

#### Not done

- `REQUIREMENTS.md` is still to be written by the chief developer, and was not touched (Rule 2). The working tree
  holds Requirements 1 to 13, not yet committed; Requirement 0 is still the template's instruction.
- Placeholders left, each to be filled in when its answer is known:
  - `STACK` in `AGENTS.md`, and `TEST_COMMAND` in `AGENTS.md` and `MAINTAINER.md`, when the first code is
    written;
  - `MAINTENANCE_TASK`, `MAINTENANCE_TASK_ANCHOR`, `MAINTENANCE_STEPS` and `CODE_OVERVIEW` in
    `MAINTAINER.md`, when the code has taken shape;
  - `USAGE` in `README.md`, when there is something to use;
  - `SECURITY_CONTACT` in `.github/SECURITY.md`, before the first release.
- `TEST_COMMAND` in `.github/workflows/checks.yml` and `code_pattern` in `.github/scripts/check-rules.sh` were left
  for the first code; the pattern is then to take `.ts`, `.css` and `.html` as well.
- No code was written, and there are no tests.

#### Questions

1. **The description.** None was given at the setup. The one in `README.md` and `AGENTS.md` was read from
   `REQUIREMENTS.md` and the repository's name. Proposal: keep it until a sentence is given to replace it.
2. **The name in Rule 2.** `git config user.name` gives only the GitHub account, `cnordenb`. Rule 2 was given the full
   name that `LICENSE` already held, followed by the account. Proposal: keep it.
3. **The limit of 100 tests.** Rule 5 set it, and now says "TypeScript, CSS, and HTML only", so no rule sets a limit.
   `AGENTS.md`, `TESTS.md`, `MAINTAINER.md`, the `tests-doc` and `rules-check` skills and `check-rules.sh` still name
   100 tests and Rule 5. Meanwhile the limit is read as still holding, as those files say. Proposal: give the limit a
   rule of its own, Rule 24, which is free, and point those files at it; or lift it, and take it out of them.
4. **Rule 32 and Rule 15.** Rule 32 gives each page its own `index.html`, so the three pages of Requirement 1 would
   have three files of the same name, which Rule 15 forbids and `check-rules.sh` fails. Also, a website with a file per
   page is not a single-page application. Proposal: one `index.html` that shows each page by its address, which keeps
   Rule 15 and the "SPA" of Rule 32; or, if a file per page is meant, add `index.html` to the exceptions of Rule 15.
5. **Two Requirements 12.** `REQUIREMENTS.md` numbers two requirements 12, so a test or the log cannot name either one
   alone. Proposal: renumber the second 13 and the last 14.

### 14:20:06: the three pages and the contact server, a first prototype

#### What changed

- **Why.** Requirements 1 to 14 were made into a first prototype of the website. The contact form's server was taken
  from the contact server of an earlier sandbox of the website, written in JavaScript, and rewritten in TypeScript.
- **Settled before the work.** The catalogue is a file kept by hand in the repository, and the commit graph is fetched
  live from GitHub. Rule 28's 14 kB is all the landing page loads, each file gzipped, added up. The tests run in a
  real browser with Playwright. The intro line's adjectives are Maintainable, Accessible, Secure, Tested, Sustainable
  and Usable.
- **Landing page.** `web/index.html`, `web/site.css` and `web/landing.css`. The logo is `web/logo.svg`, a copy of
  nordenbrink.fi/brand/logo.svg left as it was. `src/landing.ts` fades the intro line's word out every 3 seconds,
  changes it and fades it in again (Requirement 6); on a device set to reduce motion the word does not change.
- **Contact page.** `web/contact/index.html` and `web/contact/contact.css`, laid out as nordenbrink.fi/contact, without
  its picture of the email address and its footer. `src/contact-form.ts` posts the form as JSON and shows the server's
  answer below it.
- **Server.** `server/main.ts` serves `web/` and takes the contact form's messages at `/api/contact`.
  `server/contact.ts` checks a message: every field filled in, a name without line breaks or angle brackets, a valid
  email address, and fields of at most 100, 200 and 5000 characters. A message with the hidden field filled in, as by a
  bot, is answered as if sent and dropped. Each address may send 5 messages in 10 minutes, the address being the last
  one in `X-Forwarded-For`, which the proxy in front sets, or else the connection's. `server/mailer.ts` hands a message
  to Resend, with the sender to reply to. `server/files.ts` serves the files, refuses paths outside `web/`, leads a
  folder without its slash to its `index.html`, and sends a Content Security Policy that allows the pages to reach only
  the server itself and GitHub's API. Without `RESEND_API_KEY`, `MAIL_TO` and `MAIL_FROM` set, the form answers that it
  is not set up yet.
- **Portfolio page.** `web/portfolio/index.html` and `web/portfolio/portfolio.css`, with the scripts in
  `src/portfolio/`. A bar at the top holds the header as a link to the landing page, and the heading "Portfolio". The
  tabs Browse and Overview follow the arrow keys. Browse searches the tags by the start of the tag or of a word in it,
  sorts by "Recently updated", "Name" or "Size", and filters by tag: any chosen tag of a kind, for every kind something
  is chosen in. Overview draws a pie chart of the lines per language, a table of the total and average KLOC, and the
  commit graph of the last 12 weeks, from three pages of 100 public events of the catalogue's account, fetched when
  Overview is first opened and again every 5 minutes.
- **Catalogue.** `web/portfolio/projects.json` holds 26 projects, read from the clones of the account's repositories
  found on the machine: their names, the first line of each README, their addresses, the dates of their last commits,
  and the lines that are not blank per language, counted over the files Git tracks.
- **Tools.** `package.json` and `package-lock.json`: TypeScript 6.0.3, `@types/node`, Playwright 1.65.0 and c8 12.0.0,
  at exact versions. `npm run build` compiles `src/` into `web/js/`, which Git leaves out; Node 26 runs the server's
  TypeScript as it is.
- **Tests.** 60, from none: unit tests 1 to 19, browser tests 20 to 56 and maintainability tests 57 to 60. `TESTS.md`
  lists each one.
- **Checked.** All 60 tests passed, and so did `check-rules.sh`. Each of these was broken on purpose and put back:
  - the landing page's fade taken out, the logo moved right, the dark colours renamed, the message box made taller and
    the form left filled in after sending: 7 tests failed;
  - a comment, a long function and a file of another language put in: Tests 58 to 60 failed;
  - the first address of `X-Forwarded-For` taken, as before the fix: Test 17 failed;
  - the socket's address taken over the forwarded one: Test 18 failed; a limit of a sixth of a second: Test 16 failed;
  - the oldest week left out, and a push without a count counted as none: Test 10 failed;
  - the send button left disabled after an answer: Test 24 failed;
  - the pie's angles shrunk: Test 50 failed; the bars drawn below the graph, or all in its first week: Test 53 failed;
  - the commits subtracted in the graph's name: Test 52 failed;
  - a date in the catalogue written as words: Test 57 failed, naming the project and the field.
- **ub-mode.** crapper: every function under CRAP 10, the highest `setupTabs` at 8.1. dryer: no repeated code.
  mutator, on the server and `browse.ts` against the unit tests: 37 of 53 mutants killed, 14 survived, 2 run by no test.
  On the pages' other scripts against the unit and browser tests: 83 of 131 killed, 41 survived, 7 run by no test.
  Before this section's fixes, 35 and 69 were killed. Tests 16 and 50 were made stricter after that run, and were
  shown by hand to catch two more: a limit that refuses the fifth message, and a pie slice over half drawn the short
  way. `server/files.ts` line 63, which mutator ran against the unit tests only, was broken by hand: the browser tests
  stalled on pages that came empty, and the run was stopped.
- **Accessibility.** axe-core, run once by hand at WCAG 2.2 AAA, in light and dark mode, on a phone's and a desktop's
  screen, found nothing on any page or tab. `@axe-core/playwright` was then taken out of the tools, as no test uses
  it.
- **Documents.** `MAINTAINER.md` written, its first chapter how to add a project to the portfolio. `TESTS.md`:
  Tests 1 to 60. `TERMINOLOGY.md`: 24 terms, from website to mutant. `AGENTS.md`: the stack and the test command. `README.md`: how to use it. `.github/workflows/checks.yml`: Node.js 26, Chromium, and `npm test`.
  `.github/scripts/check-rules.sh`: TypeScript, CSS and HTML as code, and `index.html` as Rule 15 now allows.
  `.gitignore`: what the tools leave behind and `server/.env`. `DECISIONS.md`.
- **Answers.** Of the questions of 12:08:36, in
  [the project set up from the template](#120836-the-project-set-up-from-the-template): Rule 15 now allows a file named
  `index.html` more than once, so each page has its own (4); the requirements are numbered 1 to 14 (5).

#### How the rules were read

- **Rule 5.** The code is TypeScript, CSS and HTML. The catalogue and the settings are JSON, the logo is an SVG image
  and `server/.env.example` is a list of settings: data, not code (Rule 26). Test 58 allows those endings.
- **Rule 25.** No rule or requirement names accessibility, so no accessibility test was written; axe-core ran once by
  hand. See Question 2. A test was added for a mutant only where a requirement asks for what it changed: the drawing
  of the charts (Tests 50 and 53), sending again (Test 24), and the edge of the commit graph (Test 10). Mutants at
  limits that no requirement sets were left; see Question 6.
- **Rule 30.** Every page has the same parts and the same layout at every screen size; only the sizes scale with the
  screen. Test 55 checks five sizes, from a phone to a desktop.
- **Rule 32.** Each page is a folder of `web/` with its own `index.html`, which loads one script.

#### Obstacles met, and how they were solved

- **The logo's address.** nordenbrink.fi/brands/logo.svg, as Requirement 2 gives it, answers 404. The logo is at
  nordenbrink.fi/brand/logo.svg, and was copied from there.
- **TypeScript 7.0** has no compiler API yet, which Tests 59 and 60 use to find comments and functions. TypeScript
  6.0.3 is used instead.
- **Coverage of the pages' scripts.** crapper and mutator take LCOV. c8 writes it from Node's coverage and from the
  coverage Chromium gives Playwright, mapped back to `src/` through the build's source maps.
- **A made-up address in X-Forwarded-For.** The first address of the header was taken as the sender's, so anyone
  could send a different one with every message and never meet the limit. The last address is taken now, which the
  proxy adds itself; Test 17 checks it. mutator's changes to `clientAddress` that no test noticed led to it.
- **Names matched in part.** Playwright finds an element by a part of its name unless told otherwise, so the commit
  graph named "-5 commits" passed for "5 commits". Tests 49 and 52 now match the whole name.

#### Not done

- The commit graph was not tried against GitHub itself, only against the answers the tests give in its place. Nor was
  a message sent through Resend: Test 19 checks only what is handed to it.
- The catalogue is not checked by a human. 11 projects have no description, some descriptions end where the first 120
  characters do, and some repositories may be private or not meant to be shown.
- The website has not been put on a server. `MAINTAINER.md` says to run it behind a proxy, such as nginx.
- The website was tried in Chromium only, at five screen sizes; not in Firefox, nor Safari, nor on a real phone.
- Mutants that survived, by kind; a test for any of them would be for no requirement, rule or bug found before
  (Rule 25):
  - the same behaviour either way: `??` for `||` where the value is never empty, the pie turned by a whole turn, a
    bar moved within its own week;
  - limits that no requirement sets: the largest message and field, the 10 minutes, a catalogue with one language or
    none, 12 weeks without a commit, and the checks of the catalogue's line counts (see Question 6);
  - wording: "1 project", "1 commit", the server's reason for a refused message, and the project's number in the
    catalogue's error;
  - what no test looks at: the KLOC shown with each project in the list, the send button disabled while sending, the
    filters closing on Escape or a click outside, the tabs' `aria-selected` and `tabindex` after a change, and the
    mailer when Resend cannot be reached.
- `npm audit` reports 4 advisories of moderate severity in `glob` and `minimatch`, which only c8 uses, to measure
  coverage on the machine. Its fix is to go back to c8 9.1.0, which changes how c8 is used; it was not done.
- `SECURITY_CONTACT` in `.github/SECURITY.md` is still a placeholder, to be filled in before the first release.

#### Questions

1. **Pausing the intro line.** WCAG 2.2's success criterion 2.2.2, at level A, asks for a way to pause what changes by
   itself for more than 5 seconds. The intro line changes every 3 seconds as long as the page is open. Requirement 2
   allows only two buttons, so no pause button was added; only the device's setting to reduce motion stops it.
   Proposal: let the word stop after one round of the six adjectives and stay on the first; or allow a third, small
   button to pause it.
2. **Accessibility tests.** `.github/ACCESSIBILITY.md` aims at WCAG 2.2 AAA and `TESTS.md` has a category for
   accessibility tests, but Rule 25 allows a test only for a requirement, a rule or a bug found before. Proposal: a
   rule that the website meets WCAG 2.2 AAA; then one test per page with axe-core, in light and dark mode.
3. **The catalogue.** It was made from the clones on the machine, without a human choosing. Proposal: read
   `web/portfolio/projects.json` before the website is published, take out what is private or not meant to be shown,
   and write the missing descriptions.
4. **The logo's address in Requirement 2.** It reads nordenbrink.fi/brands/logo.svg, which answers 404; the logo is at
   nordenbrink.fi/brand/logo.svg. Proposal: correct the requirement.
5. **Requirement 0.** It is still the template's instruction. Proposal: "These requirements apply to the website in
   current browsers on desktops, phones and tablets, in English."
6. **The server's limits.** No requirement sets the largest message (32 KB, and 100, 200 and 5000 characters) nor
   the 5 messages in 10 minutes, so no test checks the exact values, and mutator's changes at those limits went
   unnoticed. Proposal: leave them to the code, as now; if the values matter, name them in a requirement.
7. **Commits from GitHub's events.** GitHub's events of a push may not say how many commits it held: a cut to these
   events was announced for 2025, and it was not checked against GitHub. Where the number is missing, each push counts
   as one commit, so the graph may show pushes rather than commits. Proposal: keep it so, as it needs no more requests;
   if the number of commits matters, count them per repository with GitHub's commits API, a request per repository.
8. **Earlier questions.** Questions 1 to 3 of 12:08:36 are still open: the description, the name in Rule 2, and the
   limit of 100 tests.

## 2026-11-17

### 17:53:32: the landing page laid out as the new design

#### What changed

- **Why.** A design of the website was given as one HTML file, `Carl Nordenbrink — Software Engineer.html`, in the
  main folder, and the landing page was to look the same as its landing page. Three choices were put first and
  decided: the design's layout exactly, with Requirements 2 to 5 to be worded again to match (Question 1); the six
  adjectives kept, with a new one every 2.6 seconds as in the design; and the design's logo.
- **Landing page.** `web/index.html`: the header, "Carl Nordenbrink", small at the top left; the logo centred above the
  intro line; the intro line large, in a serif font, with "by default." in blue and a full stop; the two buttons
  round and outlined, "Portfolio" in orange; the tagline, now "Software Engineer in Lahti, Finland.", at the bottom
  right. The header is still the page's one `h1`, and the intro line a paragraph, so the page has the same parts.
- **Colours.** `web/landing.css` sets the design's colours, light and dark, on `.landing`, over those of `site.css`.
  The contact and portfolio pages keep their own.
- **Logo.** The design's logo, the monogram of nordenbrink.fi/brand/logo.svg redrawn as one path, is drawn in
  `web/index.html`: once in white with a thick outline, then over it in `--navy`, which changes with light and dark
  mode. `web/logo.svg` is unchanged, and is now only the icon in the browser's tab.
- **Intro line.** Each of the six words is a `<span>`, all in one cell of a grid, aligned right, so the line keeps the
  width of the longest word. `src/landing.ts` takes the class `on` from the word shown every 2.6 seconds (`turnMs`),
  and gives it to the next word when the fade out ends. Before, one word was written over every 3 seconds, and the
  line was centred again with each word.
- **Contact page.** `web/contact/index.html` and `contact.css`: the landing page's header at the top left, still a
  link to the landing page, and its tagline at the bottom right, as Requirement 8 keeps both. `web/site.css` styles
  them once for both pages, as `.top-bar` and `.bottom-bar`, with the side margin `--pad`.
- **Tests.** Still 60. Changed: Test 20 compares the footer as well as the banner; 26 checks the logo centred above
  the intro line; 28 the header at the top left; 29 the new tagline; 30 the tagline at the bottom right; 31 and 34 the
  line as the screen shows it, with the full stop; 35 the fade at 2.6 seconds; 39 the buttons' text colour, as
  neither button has a background now. `tests/browser/fixtures.ts` holds the tagline's text for all of them.
- **Checked.** On the old pages, Tests 20, 26, 28 to 31, 34, 35 and 55 failed, each on the part it checks. After the
  change all 60 tests passed. With the Portfolio button given the Contact button's colour, Test 39 failed; with the
  contact page's tagline cut to "Software Engineer", Test 20 failed and showed both lines; both were put back.
  Screenshots of the design and of the page, at 1366×768, 360×640 and 640×360, in light and dark mode, were compared
  by eye. They are the same, except that the logo, the intro line and the buttons sit 20 to 35 px lower than in the
  design, as Requirement 6 puts the intro line at the centre of the screen.
- **ub-mode.** crapper: `rotate` 6.0, all of it covered, and no function at 10 or over. dryer, on `src/`, `server/`
  and `tests/`: no repeated code. mutator, on `src/landing.ts` against the landing and site tests: 7 of 7 mutants
  killed, two of them (`?.` made `.`) by the type checker rather than by a test.
- **Documents.** `TESTS.md`: Tests 20, 26, 28 to 31, 34, 35 and 39, and the lines of Tests 20 to 40.
  `MAINTAINER.md`: the table of files, and under The pages: colours, the header and the tagline, the landing page's
  middle, the logo, no scrolling, the intro line's words and the 14 kB. `TERMINOLOGY.md`: header, tagline, logo,
  intro line and landing page changed, icon added. `DECISIONS.md`.
- **Replaced.** Of [the first prototype](#142006-the-three-pages-and-the-contact-server-a-first-prototype): the
  logo as a copy of nordenbrink.fi/brand/logo.svg, a new word every 3 seconds, and the Portfolio button filled with
  the accent colour.

#### How the rules were read

- **Rules 1 and 2.** `REQUIREMENTS.md` still puts the logo at the top left, the header at the top centre and the
  tagline "Software Engineer" below the header, and only the chief developer may change it. The page, the tests and
  `TERMINOLOGY.md` follow the design, as decided; Question 1 gives wording for the requirements. Until they are
  changed, Tests 26 and 28 to 30 check a layout that the requirements do not yet state.
- **Requirement 6.** The intro line stays at the centre of the screen, as the requirement asks, rather than where the
  design has it; the rest of the layout is the design's.
- **Rule 29.** The design scrolls by 166 px on a phone on its side; the page does not. Test 54 checks it.
- **Rules 10 and 12.** The design's one comment was left out, and the logo's path is wrapped over 8 lines of at most
  120 characters.

#### Not done

- `REQUIREMENTS.md` was not changed (Rule 2); see Question 1.
- The design file is still in the main folder, which so holds 9 files where Rule 14 allows 8. `check-rules.sh` does
  not count it, as the dash in its name stops the script from finding it. See Question 5.
- The design's colours were kept as they are, though some fall short of WCAG 2.2 AA; see Question 3.
- The contact and portfolio pages keep their old look. The contact page's tagline is in that page's own grey, lighter
  in dark mode than the landing page's.
- On a phone on its side, the contact page's message box is one line high.
- The icon in the browser's tab is still the white square of nordenbrink.fi/brand/logo.svg.
- The page was tried in Chromium on Windows only, where the serif font is Palatino Linotype. Other systems draw the
  intro line in another serif font, and so at another width.

#### Questions

1. **Requirements 2 to 5.** They no longer match the landing page. Proposal, to be written by the chief developer:
   - 2: "... one logo (the monogram of nordenbrink.fi/brand/logo.svg, redrawn in one colour), one header, ...";
   - 3: "The landing page's logo will be positioned centre, above the intro line.";
   - 4: "The landing page's header (hero title) will be "Carl Nordenbrink" and positioned top left.";
   - 5: "The landing page's tagline (hero subtitle) will be "Software Engineer in Lahti, Finland." and positioned
     bottom right.";
   - and Requirement 6 with the full stop of Question 2. Requirement 8 can stay as it is.
2. **The intro line's full stop.** The design ends the line "by default." and the page does too; Requirement 6 writes
   it without. Proposal: add the full stop to Requirement 6, as the design has it; or take it off the page.
3. **Contrast.** Against the background: "Portfolio" in light mode 3.82 to 1, below AA's 4.5; "by default." in dark
   mode 3.27 to 1, below AA's 4.5 for text of its size on a phone; the tagline 5.7 to 1, below AAA's 7; the Contact
   button's border 1.5 to 1, below the 3 to 1 asked of a control's edge. `.github/ACCESSIBILITY.md` aims at AAA.
   Proposal: for AA, orange `#b25610` in light mode and blue `#5f7bcd` in dark mode; for AAA, `#84400c` and `#8a9fdb`,
   and the tagline `#4f535c` light and `#9da1a7` dark. Each is the design's colour made darker or lighter.
4. **The tagline's space below.** In the design, the padding of the class `wrap` overrides that of the footer
   (1.25rem above, 1.5rem below), so the tagline touches the foot of the screen, by the look of it by accident. The
   page copies it. Proposal: give the tagline the space the design's footer asks for.
5. **The design file.** It is not part of the website and puts a ninth file in the main folder (Rule 14). Proposal:
   delete it, or keep it outside the repository, once the page has been reviewed.
6. **The other pages.** Proposal: give the contact and portfolio pages the landing page's colours and buttons next,
   so that the website looks like one.
7. **Earlier questions.** Questions 1 to 8 of 14:20:06 on 2026-11-10 are still open. The first, a way to pause the
   intro line (WCAG 2.2.2), weighs a little more now that the word changes every 2.6 seconds.

### 18:01:50: the landing page's colours at WCAG 2.2 AA

#### What changed

- **Why.** The accessibility goal is now WCAG 2.2 AA, not AAA: `.github/ACCESSIBILITY.md` says so, with a checklist of
  the 55 success criteria of levels A and AA. Light and dark mode follow the device (Rule 31), so each colour of text
  is chosen for, and checked against, the background of its own mode.
- **Colours.** `web/landing.css`: in light mode the orange of the Portfolio button, `--accent`, is `#a6500f`, was
  `#c45f12`, and its hover tint `--tint` follows it. In dark mode `--navy`, the blue of "by default." and of the logo,
  is `#5f7bcd`, was `#4062c4`. Every other colour is the design's.
- **Tests.** Still 60, none changed: no rule or requirement sets a contrast, so no test checks one (Rule 25).
- **Checked.** All 60 tests passed. On the page, at 360×640, in light and in dark mode, the contrast of each text
  against what is behind it is at least 4.5 to 1, both at rest and with the Portfolio button hovered. The lowest are
  "Portfolio" in light mode, hovered, at 4.54, and "by default." in dark mode at 4.53. Before, they were 3.82 (3.47
  hovered) and 3.27. `#b25610`, proposed at 17:53:32, gives 4.51 at rest but only 4.07 hovered, so the darker
  `#a6500f` was taken.
- **Documents.** `MAINTAINER.md`: under Colours, AA in place of AAA, and to check a colour in both modes and on hover.
  `DECISIONS.md`.
- **Answers.** Of the questions of 17:53:32, in
  [the landing page laid out as the new design](#175332-the-landing-page-laid-out-as-the-new-design): Requirement 6
  now ends "by default." with a full stop, as the page does (2); the goal is AA, met with a colour for each mode (3).
  Requirements 2 to 5 are unchanged, so Question 1 is still open.
- **Replaced.** The design's orange in light mode and its blue in dark mode, kept as they were at 17:53:32.

#### How the rules were read

- **The Contact button's border.** At 1.5 to 1 it is below the 3 to 1 of criterion 1.4.11, but 1.4.11 asks that only
  of what is needed to see that a control is there. The button's label, at 15 to 1 or more, shows it, so the border
  was kept as the design has it.
- **Earlier sections.** Those of 2026-11-10 and of 17:53:32 still name AAA. A log is never rewritten, so they were
  left, and this section records the change.

#### Not done

- **Reflow (criterion 1.4.10, AA).** At 320×256 CSS pixels, a window of 1280×1024 zoomed to 400 %, the landing page
  does not scroll, but its parts overlap: the logo covers the end of the header, and the tagline runs into the
  buttons. See Question 1.
- **Pause, stop, hide (criterion 2.2.2, A).** The intro line still changes by itself with no way to pause it; this is
  Question 1 of 14:20:06 on 2026-11-10.
- The contact and portfolio pages were not checked again. Their colours, in `site.css`, are unchanged, and met AAA
  when axe-core ran on 2026-11-10.
- No item of the checklist in `.github/ACCESSIBILITY.md` was marked.
- `.claude/skills/project-setup/SKILL.md` still names AA as an option beside the template's AAA. It describes the
  template, not this project, and was left as it is.

#### Questions

1. **The landing page on very short screens.** Proposal: below 360 px of height, shrink the logo, the gaps around it
   and the header's height with the screen, so that nothing overlaps at 320×256; from 360 px up the page stays as
   the design.
2. **Earlier questions.** Questions 1 and 4 to 6 of 17:53:32 are still open, and Questions 1 to 8 of 14:20:06 on
   2026-11-10. Question 2 of 14:20:06 proposed a rule that the website meets WCAG 2.2 AAA, with tests by axe-core;
   it would now read AA.

### 19:05:30: the contact and portfolio pages as the design, with GitHub's graph

#### What changed

- **Why.** The contact and portfolio pages were to look like those of the design, as the landing page does, and the
  line graph of commits was to give way to a commit graph as GitHub shows it, kept up to date with GitHub. Three
  choices were put first and decided: the server fetches the graph from GitHub, rather than a daily CI job; the top
  of the contact page as the design has it; and the email address optional, as in the design.
- **Colours.** `web/site.css` now holds the design's colours, light and dark, for every page, and `web/landing.css`
  only the landing page's layout. The contact page draws its button, and the border of the field being typed in, in
  the text's colour, as the design does.
- **Top bar.** On the contact and portfolio pages, the logo at the top left is a link named "Home" to the landing
  page, and the page's title, "Contact" or "Portfolio", is at the top centre in the serif font. The contact page no
  longer has the header and the tagline, as the design has neither there.
- **Logo.** `web/logo.svg` holds the logo once, as the symbol `#logo`, which every page draws with `<use>`; the file
  draws it in navy, as the icon in the browser's tab. Before, `web/index.html` held the logo's path, and
  `web/logo.svg` was a copy of nordenbrink.fi/brand/logo.svg of 8.4 kB gzipped. Everything the landing page loads is
  now 3.4 kB gzipped, was 11.8 kB.
- **Contact page.** `web/contact/index.html` and `contact.css`: the line "Send a message from here or email me at
  [the email address]", the address a link; the fields named by their placeholders, "Your name (required)", "Your
  email (if you want a reply)" and "Your message (required)", the same words hidden in each label for screen readers;
  the button "Send message"; and at the bottom right a link to LinkedIn with its mark, `linkedin.svg`.
- **Optional email.** `server/contact.ts` mails a message without an email address, with no `reply_to`; an address
  that is given must still be valid. A message without a name or a text gets "Please write your name and a message."
- **Mailer.** `server/mailer.ts` is now `resendMailer` in `server/contact.ts`, so that `server/` holds 7 files with
  `github.ts`.
- **Browse.** `web/portfolio/index.html` and `portfolio.css`: the design's square tabs and framed panel; the search
  bar, Sort by and Filters in the design's style, in the same order as before; each project with its name and
  GitHub's mark, `github.svg`, its KLOC at the right, its description, its tags and "Last commit" with the date as
  day.month.year. A project's link opens in a new tab, as in the design, and says so to screen readers.
- **Overview.** Three cards: Languages, the pie with its legend in two columns; Size, the table of total and average
  KLOC; and Commits, the commit graph, across both columns. Below them, a link to the account on GitHub.
- **Pie.** `languageShares` in `src/portfolio/overview.ts` names the five largest languages and puts the rest
  together as Other when there are more than six, as the pie has six colours, `.c0` to `.c5`.
- **Commit graph.** In place of 12 bars of the commits in the public events of each week, the graph is GitHub's
  contribution graph of the account: a square for each day of the last year, a column for each week from Sunday at
  the top, in GitHub's five levels and greens for light and dark, the months above, Mon, Wed and Fri beside, and a
  scale from Less to More. The first month's name is left out when the next comes within 3 weeks, so that the two do
  not overlap. Each square's title gives the day's contributions; the line above the graph, "1,234
  contributions in the last year", also names it as an image. On a narrow screen it scrolls sideways, and opens at
  the latest weeks. `src/portfolio/calendar.ts` holds the data's shape, in the names of GitHub's API, and checks it;
  `charts.ts` draws it.
- **Server.** `server/github.ts` asks GitHub's GraphQL API for the graph of the account in `projects.json`, with the
  token `GITHUB_TOKEN` of `server/.env`. `hourly` asks at most once an hour, and keeps the last answer while GitHub
  fails. `server/app.ts` serves it at `/api/commit-graph`, or answers 503 without a token and 502 when GitHub has not
  yet answered. The page asks for it when Overview is first opened and every 5 minutes, as before, but no longer
  calls GitHub itself: the Content-Security-Policy in `server/files.ts` dropped `connect-src` with
  `https://api.github.com`.
- **Tests.** 64, up from 60. Added: Test 20, a message without an email address is mailed; 21, the server serves
  GitHub's graph, asked with the token for the account; 22, GitHub is asked again after an hour, not before; 56, each
  month is named above its first week, the first only with 3 weeks of room; 57, the logo on the contact and portfolio
  pages leads to the landing page. Changed: 10 checks the pie's six languages, or five and Other, in place of the
  commits per week; 19 sends through `resendMailer`; 23,
  was 21, the fields' new names; 54, was 52, the graph's name; 55, was 53, each day in its week's column, its
  weekday's row and its level's colour, in place of the bars; 59, was 55, the new parts of the contact and portfolio
  pages. Removed: Test 20, the contact page's header and tagline. Renumbered: 21 to 24 as 23 to 26, 25 to 40 as 27 to
  42, 41 to 52 as 43 to 54, 54 to 56 as 58 to 60, 57 to 60 as 61 to 64.
- **Checked.** All 64 tests passed, and `check-rules.sh`. Each added or changed test failed when the code it protects
  was broken on purpose, and each break was undone: Test 10 with `slices` at 7; 20 with an empty email address kept
  as one; 21 with the login `octocat`; 22 with half an hour in place of an hour; 23 without the fields' hidden names;
  54 with "past year"; 55 with Saturdays drawn in Sunday's row; 56 with the first month named only with more than 3
  weeks of room; 57 with the logo's link changed; 59 with the contact page's footer hidden. The pages and the design,
  the contact page, Browse and Overview, at 1366×768, 360×640 and 640×360, in light and dark mode, were compared by
  eye on screenshots, with a made-up year as the commit graph. Every text meets 4.5 to 1 against what is behind it,
  in both modes; the lowest are those of 18:01:50, and "Thanks, your message has been sent." in green in light mode,
  4.87.
- **ub-mode.** crapper: no function at 10 or over; the highest are `setupTabs` 8.1, `answer` 8.0, `setupPopup` 6.2,
  `months` and `languageShares` 6.0. dryer, on `src/`, `server/` and `tests/`: no repeated code. mutator, with every
  line run by the tests: on `server/github.ts`, `contact.ts`, `app.ts` and `src/portfolio/overview.ts`, against the
  unit tests, 56 of 75 mutants killed; on `calendar.ts` and `charts.ts`, against the unit tests and
  `portfolio.spec.ts`, 30 of 62; on the lines of `portfolio.ts` that changed, 14 of 32. Two of its findings changed
  the code. `languageShares` now counts every share from the lines, Other's too, which was a sum of shares, and
  Test 10 checks six languages as well as seven, with their shares. `months` is shorter: each month named at its
  first week, and the first left out when the next comes within 3 weeks; a guard that changed nothing,
  `weeks.length > 0`, was taken out, and Test 56 checks a year of each kind. After that, 17 of 24 mutants of
  `calendar.ts` were killed, 9 of 11 of `months`.
- **Documents.** `TESTS.md`: Tests 10, 20 to 23 and 54 to 57, and the numbers and lines of Tests 8 to 64.
  `MAINTAINER.md`: the table of files, the diagram, and under The pages: colours, the top bar, links out of the
  website, the contact form, the logo and the 14 kB; under the catalogue: the pie and the commit graph; under The
  server: how to make the token; the numbers of the tests. `TERMINOLOGY.md`: header, tagline, logo, icon, contact
  form, contact page, server and commit graph changed; top bar, contribution, token and Other added. `README.md`: the
  token, and GitHub's mark under Acknowledgements. `server/.env.example`: `GITHUB_TOKEN`. `DECISIONS.md`.
- **Answers.** Of the questions of 17:53:32, in
  [the landing page laid out as the new design](#175332-the-landing-page-laid-out-as-the-new-design): the contact and
  portfolio pages now have the landing page's colours and buttons (6).
- **Replaced.** Of [the first prototype](#142006-the-three-pages-and-the-contact-server-a-first-prototype): the
  commit graph of 12 weeks of public events, fetched by the page; the portfolio page's bar with the header as a link;
  the contact page laid out as nordenbrink.fi/contact. Of
  [the landing page laid out as the new design](#175332-the-landing-page-laid-out-as-the-new-design): the contact
  page with the landing page's header and tagline; the logo drawn in `web/index.html`, and a copy of
  nordenbrink.fi/brand/logo.svg as the icon; the design's colours on the landing page only.

#### How the rules were read

- **Rule 0.** A daily CI job would have had to commit GitHub's data to the repository as a bot, which Rule 0 forbids.
  The server fetches the graph instead: nothing is committed, and the graph is at most an hour old.
- **Rules 1 and 2.** Requirement 8 still says that the contact page keeps the landing page's header and tagline, with
  nordenbrink.fi/contact as its model. The page follows the design, as decided, and Question 1 gives wording. Until
  the requirement is changed, Test 57 checks the logo's link home in place of the header and tagline.
- **Requirement 14.** GitHub's graph counts contributions, of which commits are one kind, as its profile does. It was
  taken as the commit graph asked for; see Question 2.
- **Rule 14.** With `github.ts`, `server/` would have held 8 files, so `mailer.ts` became part of `contact.ts`, which
  already held its type.
- **Rule 25.** Test 10 makes one check: the pie of six languages and of seven, the two sides of where Other begins.
  Test 22 makes one check of three requests in a row.
- **Rule 29.** The contact page does not scroll at the five sizes of Test 58: on a phone on its side the message box
  shrinks to one line, and the top bar is lower.
- **Rule 30.** Every page has the same parts in the same places at every size. On a phone the tools of Browse take
  three rows, two on its side, and the commit graph scrolls sideways as GitHub's does.
- **The marks of LinkedIn and GitHub.** The design draws them as `data:` images, which the Content-Security-Policy
  blocks, so each is a file of `web/`. GitHub's is from Octicons, under the MIT licence, credited in `README.md`.

#### Not done

- `REQUIREMENTS.md` was not changed (Rule 2); see Question 1.
- No token was made, and GitHub's real API was not called: the tests answer for it, in the shape GitHub's
  documentation gives. Until `GITHUB_TOKEN` is set in `server/.env`, Overview says "The commits could not be loaded
  from GitHub." See Question 3.
- A screen reader hears the graph only as its total. Each day's count is in its square's title, which shows only
  under a mouse, not on touch or from the keyboard.
- The design's six figures for the last 30 days were left out: the catalogue holds no such data, and Requirement 14
  asks for the total and average KLOC.
- **Mutants left alive.** Most change nothing that can be seen: `??` made `||` where the value is never empty or 0,
  `?.` made `.` where the value is always there. The others are in what no requirement sets, so no test was written
  for them (Rule 25): the limits on a message's size and on messages per address, as decided on 2026-11-10; the
  server's error messages; a request without `X-Forwarded-For`; Resend out of reach; an empty catalogue's average;
  the checks of GitHub's counts; "1 contribution" and "1 project" in the singular; each project's KLOC; where the pie
  starts and how its arcs are drawn, and a pie of one language; the commit graph's `viewBox` and the places of Mon,
  Wed and Fri; the popup closing on Escape or on a click outside it; Overview shown only once; and the tabs'
  `aria-selected`, `tabIndex` and arrow keys, accessibility, untested as decided on 2026-11-10.
- The design file is still in the main folder; see Question 5 of 17:53:32.
- The pages were tried in Chromium on Windows only. No item of the checklist in `.github/ACCESSIBILITY.md` was marked.

#### Questions

1. **Requirement 8.** It no longer matches the contact page. Proposal, to be written by the chief developer: "The
   contact page will have the logo at the top left as a link to the landing page, the title "Contact" at the top
   centre, a contact form for a name, an optional email address and a message, and a link to LinkedIn at the bottom
   right."
2. **Commits or contributions.** GitHub's graph counts commits, pull requests, issues and reviews. Proposal: Requirement
   14 to say "a live contribution graph, as on GitHub"; or keep "commit graph", meaning GitHub's graph, as
   `TERMINOLOGY.md` defines it.
3. **The token.** A token is needed where the website runs, and it expires. Proposal: a fine-grained token with no
   permissions, made as `MAINTAINER.md` says, renewed before it expires; until then the page says the commits could
   not be loaded, and the server's console says why.
4. **The fields' names.** As in the design, a field is named by its placeholder, which goes once something is typed
   in it; a screen reader still reads the hidden label. Proposal: small visible labels above the fields, in the
   muted colour.
5. **The charts' colours.** In light mode, the lightest green is 1.17 to 1 against its card, the next 1.84, and the
   pie's last colour 1.34; AA asks 3 to 1 of a graphic needed to understand content (criterion 1.4.11). The pie's
   legend gives each share in text; the graph's days are given only in their titles. Proposal: keep GitHub's greens,
   so that the graph looks like GitHub's, and give the days in a table for screen readers; or darker greens.
6. **Earlier questions.** Questions 1, 4 and 5 of 17:53:32, Question 1 of 18:01:50, and Questions 1 to 8 of 14:20:06
   on 2026-11-10 are still open.

### 20:25:12: the commit graph read from GitHub's own page, without a token

#### What changed

- **Why.** Without `GITHUB_TOKEN` in `server/.env`, the Overview tab had no commit graph, only "The commits could not
  be loaded from GitHub.", as GitHub's GraphQL API answers nothing without a token. The graph was to be in place
  without one.
- **Server.** `server/github.ts` reads the graph from `https://github.com/users/<account>/contributions`, the page
  that GitHub's profile draws it from, which needs no token. From each day's cell it takes the date and the level,
  and from the hidden text beside it the count, "No contributions" as 0. It puts the days in order of date and in
  weeks from Sunday, and adds them up for the total. On the page tried, that sum, 394, is the total GitHub gives.
  `githubCalendar` now takes only the account. `GITHUB_TOKEN` is gone from `server/main.ts` and
  `server/.env.example`, and with it the server's answer 503, "The commit graph is not set up yet."
- **Checks.** `parseCalendar` in `src/portfolio/calendar.ts` refuses a graph with no weeks, or a week with no days.
  So a page that GitHub has changed is not shown as a year without contributions; the server keeps the last graph.
- **Tests.** Still 64. Changed: Test 21 serves a page of 4 days in GitHub's form, in two rows of two, with "No
  contributions", "1 contribution" and "1,234 contributions", and checks the graph made of it.
- **Checked.** All 64 tests passed, and `check-rules.sh`. Test 21 failed on the code as it was, which asked GitHub's
  API. mutator, on `server/github.ts` against the unit tests: 16 of 23 mutants killed; the 7 left change nothing,
  `??` made `||` where the value is never empty, and `?.` made `.` where it is always there. crapper: no function at
  10 or over; the highest in `github.ts` is `daysIn`, 5.3. dryer: no repeated code. A graph with no weeks, and one
  with a week of no days, were refused. With the server started without `server/.env`, Overview showed the graph of
  `cnordenb`, "394 contributions in the last year" as GitHub's profile has it, at 1366×768 and 360×640, in light and
  dark mode.
- **Documents.** `TESTS.md`: Test 21, and the lines of Tests 11 to 22. `MAINTAINER.md`: the commit graph, and under
  The server: no token, and what to do when GitHub changes its page. `TERMINOLOGY.md`: token removed. `README.md`:
  the token removed. `DECISIONS.md`.
- **Replaced.** Of [19:05:30](#190530-the-contact-and-portfolio-pages-as-the-design-with-githubs-graph): the commit
  graph fetched from GitHub's GraphQL API with a token.

#### Not done

- The refusal of a graph with no weeks or no days has no test of its own: no requirement, rule or earlier fault asks
  for one (Rule 25).

#### Questions

1. **GitHub's page.** It is not an API, so GitHub may change it without notice. Then the graph stays as it was last
   read, and the server's console says why, until `server/github.ts` is changed as `MAINTAINER.md` says. Proposal:
   keep it, as it needs no setting; should it change often, go back to the GraphQL API with a token.
2. **Earlier questions.** Questions 1, 2, 4 and 5 of 19:05:30 are still open, and those it lists. Its Question 3, on
   the token, no longer applies.

### 20:29:39: the website opened through its own server, as the guides now say

#### What changed

- **Why.** Opened through VS Code's Live Server, at port 5501, the Overview tab still had no commit graph. Live Server
  only serves the files, so `/api/commit-graph` answered 404 and the page said "The commits could not be loaded from
  GitHub." The graph is public, but no page of another site can read it from GitHub itself: GitHub's page of the
  graph sends no `Access-Control-Allow-Origin`, and GitHub's API gives the graph only with a token. Only the
  website's server can read it.
- **Documents.** `README.md`, and `MAINTAINER.md` under The server: open the website at http://127.0.0.1:3000/ after
  `npm start`, not as files nor through a server of files only, such as Live Server, as the commit graph and the
  contact form need the website's server. `DECISIONS.md`.
- **Checked.** After `npm start`, without `server/.env`, Overview at http://127.0.0.1:3000/portfolio/ showed the
  graph and "394 contributions in the last year". No code changed, so the tests were not run again;
  `check-rules.sh` passed.

#### Questions

1. **Where the website runs.** Hosted as files only, such as on GitHub Pages, it could neither show the commit graph
   nor send the contact form's messages. Proposal: host it with its server, behind nginx, as `MAINTAINER.md` says.

### 20:56:39: public repositories only, and GitHub's language colours

#### What changed

- **Why.** Browse and Overview were to leave out private repositories and forks, and the pie was to show each language
  in the colour GitHub gives it, as listed in `github_languages.csv` of the `colour_codes` repository.
- **Catalogue.** `web/portfolio/projects.json` keeps 4 of its 26 projects: civexplorer.net, atlas-maker, frcp.net and
  Fresh-Random-Civ-Picker_GUI. Of the other 22, 19 are private, as GitHub's API answers 404 for them, and 3 are forks:
  crapper, dryer and mutator. They were taken out of the file, not hidden by the page, since the server hands the file
  to anyone who asks. The 4 kept are unchanged.
- **Language colours.** `projects.json` has a new part, `colours`: the 9 languages of `github_languages.csv`, each
  with its colour as `#rrggbb`. `parseCatalogue` in `src/portfolio/catalogue.ts` checks each, and asks a colour of
  every language a project has; without one, the server does not start and the page does not load, and the message
  names the language. `pieChart` in `charts.ts` and `legendItem` in `portfolio.ts` draw each slice and its square in
  the legend in its language's colour, which `colourOf` in `overview.ts` gives, and Other in the muted grey. The six
  colours of before, `.c0` to `.c5` in `portfolio.css`, are gone.
- **Tests.** 65, up from 64. Added: Test 53, each language in its colour from the catalogue, in the pie and in the
  legend. Changed: 62 now also asks a colour of every language. Renumbered: 53 to 64 as 54 to 65. The catalogues of
  `tests/browser/fixtures.ts` have colours for Python, TypeScript, CSS and Go.
- **Checked.** All 65 tests passed, and `check-rules.sh`. Test 53 failed on the code as it was, with the six colours
  of before. With C's colour taken out of `projects.json`, Test 62 failed with "projects.json: colours: C must be a
  colour as #rrggbb, e.g. #3572A5"; it was put back. Screenshots of Browse and Overview, at 1366×768 in light and
  dark mode, show the 4 projects, and the pie and legend in GitHub's colours. crapper: no function at 10 or over; the
  new ones 3.0 or less. dryer: no repeated code. mutator, on the lines of `catalogue.ts` and `overview.ts` that
  changed: 33 of 42 mutants killed; of the new code only `??` made `||` in `colourOf` survived, which changes
  nothing, as a colour is never empty.
- **Documents.** `MAINTAINER.md`: the first chapter, only public repositories that are not forks, an example that is
  one, and a new step 3, a colour for a new language; under Colours, the pie chart and The catalogue: the colours; the
  numbers of the tests. `TESTS.md`: Tests 53 and 62, and the numbers and lines of Tests 53 to 65. `TERMINOLOGY.md`:
  project and catalogue changed, language colour added. `DECISIONS.md`.
- **Answers.** Of the questions of 20:29:39, in
  [the website opened through its own server](#202939-the-website-opened-through-its-own-server-as-the-guides-now-say):
  the website runs with its server on a Raspberry Pi, at nordenbrink.fi (1).
- **Replaced.** Of [19:05:30](#190530-the-contact-and-portfolio-pages-as-the-design-with-githubs-graph): the pie's six
  colours, and Other as the way to keep two slices from sharing a colour; Other now keeps the pie readable.

#### Not done

- TypeScript, PowerShell and C#, of projects now taken out, have no colour in `github_languages.csv`; a project in one
  of them needs its colour added first. See Question 1.
- Python has 106 of 24,947 lines, and its share shows as "0%", since shares are rounded to whole per cent.
- `DECISIONS.md` named Tests 59 and 60 for TypeScript's compiler API, numbers not brought up to date at 19:05:30;
  they are now 64 and 65.
- Nothing stops a private repository or a fork from being added again: `MAINTAINER.md` says not to, but no test can
  tell without asking GitHub.

#### Questions

1. **Colours not in the file.** `github_languages.csv` lacks TypeScript, PowerShell and C#. Proposal: add them to it
   as GitHub has them, TypeScript `3178C6`, PowerShell `012456` and C# `178600`, for when a project in one of them is
   added.
2. **Small shares.** Proposal: show a share under 1 % with one decimal, as GitHub does, such as "Python 0.4%".
3. **Earlier questions.** Questions 1, 2, 4 and 5 of 19:05:30, and Question 1 of 20:25:12, are still open, with those
   they list.
