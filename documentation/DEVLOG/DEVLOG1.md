# Development log, part 1

Part 1 of the development log. The decisions made in the log are listed in [DECISIONS.md](../DECISIONS.md).

- [2026-11-10](#2026-11-10)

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
