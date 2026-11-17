# Decisions

- [Rules, and how they are read](#rules-and-how-they-are-read)
- [Requirements, and how they are read](#requirements-and-how-they-are-read)
- [Code and files](#code-and-files)
- [Tests](#tests)
- [Documents](#documents)

The decisions recorded in the development log in [DEVLOG/](DEVLOG/DEVLOG1.md), by subject (Rule 23). Each ends with the
day it was made, and the time where the log has one, as a link to its entry in the log. Where a later decision replaced
an earlier one, the earlier one is named after it, with its own link.

## Rules, and how they are read

- **At most 100 tests, until a rule says otherwise.** Rule 5 no longer sets the limit, but it holds as `AGENTS.md`,
  `TESTS.md` and `check-rules.sh` still state it.
  [2026-11-10 12:08:36](DEVLOG/DEVLOG1.md#120836-the-project-set-up-from-the-template)
- **Rule 5: data is not code.** The code is TypeScript, CSS and HTML. The catalogue and the settings in JSON, the SVG
  logo and marks and `server/.env.example` are data (Rule 26), and Test 63 allows them.
  [2026-11-10 14:20:06](DEVLOG/DEVLOG1.md#142006-the-three-pages-and-the-contact-server-a-first-prototype)
- **Rules 15 and 32: a folder and an `index.html` for each page.** Each page is a folder of `web/` with its own
  `index.html`, as Rule 15 now allows, and `check-rules.sh` allows it too.
  [2026-11-10 14:20:06](DEVLOG/DEVLOG1.md#142006-the-three-pages-and-the-contact-server-a-first-prototype)
- **Rule 25: no accessibility tests** until a rule or requirement asks for accessibility. axe-core was run once by
  hand.
  [2026-11-10 14:20:06](DEVLOG/DEVLOG1.md#142006-the-three-pages-and-the-contact-server-a-first-prototype)
- **Rule 28: the 14 kB are gzipped.** Everything the landing page loads, each file gzipped, adds up to at most
  14 000 bytes (Test 42).
  [2026-11-10 14:20:06](DEVLOG/DEVLOG1.md#142006-the-three-pages-and-the-contact-server-a-first-prototype)
- **Rule 30: the same parts and layout at every screen size.** Only the sizes scale with the screen (Test 60).
  [2026-11-10 14:20:06](DEVLOG/DEVLOG1.md#142006-the-three-pages-and-the-contact-server-a-first-prototype)
- **The accessibility goal is WCAG 2.2 AA**, as `.github/ACCESSIBILITY.md` says, not AAA. Each text meets 4.5 to 1,
  or 3 to 1 when large, against the background of its own mode, light or dark, at rest and on hover.
  [2026-11-17 18:01:50](DEVLOG/DEVLOG1.md#180150-the-landing-pages-colours-at-wcag-22-aa)
- **Criterion 1.4.11: a button's border may be faint** where its label, which meets 4.5 to 1, shows the button.
  [2026-11-17 18:01:50](DEVLOG/DEVLOG1.md#180150-the-landing-pages-colours-at-wcag-22-aa)
- **Criterion 1.4.11: the colours of the pie and of the commit graph may be faint**, as GitHub's own greens are,
  since the legend and the text beside each chart say what they show.
  [2026-11-17 19:05:30](DEVLOG/DEVLOG1.md#190530-the-contact-and-portfolio-pages-as-the-design-with-githubs-graph)
- **Rule 0: no automated job commits.** The commit graph is kept up to date by the server, which asks GitHub for it,
  not by a daily CI job that would commit GitHub's data as a bot.
  [2026-11-17 19:05:30](DEVLOG/DEVLOG1.md#190530-the-contact-and-portfolio-pages-as-the-design-with-githubs-graph)
- **Rule 25: one check may compare cases of one thing**, as Test 10 compares six languages and seven in one
  assertion, the two sides of where Other begins, and Test 57 a first month with 3 weeks of room and one with 2.
  [2026-11-17 19:05:30](DEVLOG/DEVLOG1.md#190530-the-contact-and-portfolio-pages-as-the-design-with-githubs-graph)

## Requirements, and how they are read

- **Requirement 2: the design's logo, kept once in `web/logo.svg`.** The logo is the monogram of
  nordenbrink.fi/brand/logo.svg (nordenbrink.fi/brands/logo.svg answers 404), redrawn in one colour as the symbol
  `#logo`, which every page draws and which is drawn in navy as the icon in the browser's tab. Replaced:
  `web/logo.svg` as the logo; the logo drawn in `web/index.html`, with a copy of nordenbrink.fi/brand/logo.svg as
  the icon.
  [2026-11-10 14:20:06](DEVLOG/DEVLOG1.md#142006-the-three-pages-and-the-contact-server-a-first-prototype)
  [2026-11-17 17:53:32](DEVLOG/DEVLOG1.md#175332-the-landing-page-laid-out-as-the-new-design)
  [2026-11-17 19:05:30](DEVLOG/DEVLOG1.md#190530-the-contact-and-portfolio-pages-as-the-design-with-githubs-graph)
- **Requirements 2 to 6: the landing page laid out as the design**, before the requirements are worded again: the
  header at the top left, the logo centred above the intro line, and the tagline "Software Engineer in Lahti,
  Finland." at the bottom right. The intro line stays at the centre of the screen, as Requirement 6 asks.
  [2026-11-17 17:53:32](DEVLOG/DEVLOG1.md#175332-the-landing-page-laid-out-as-the-new-design)
- **Requirement 6: six adjectives.** Maintainable, Accessible, Secure, Tested, Sustainable and Usable, a new one
  every 2.6 seconds, each fading out and in over 0.4 seconds, in one cell aligned right so the line does not move.
  The line ends "by default." with a full stop, as Requirement 6 now says. The word stays when the device asks to
  reduce motion. Replaced: one every 3 seconds.
  [2026-11-10 14:20:06](DEVLOG/DEVLOG1.md#142006-the-three-pages-and-the-contact-server-a-first-prototype)
  [2026-11-17 17:53:32](DEVLOG/DEVLOG1.md#175332-the-landing-page-laid-out-as-the-new-design)
  [2026-11-17 18:01:50](DEVLOG/DEVLOG1.md#180150-the-landing-pages-colours-at-wcag-22-aa)
- **Requirement 7: the Portfolio button outlined and lettered in orange**, the Contact button in the colour of the
  text; both round, without a background. Replaced: the Portfolio button filled with the accent colour.
  [2026-11-10 14:20:06](DEVLOG/DEVLOG1.md#142006-the-three-pages-and-the-contact-server-a-first-prototype)
  [2026-11-17 17:53:32](DEVLOG/DEVLOG1.md#175332-the-landing-page-laid-out-as-the-new-design)
- **Requirement 8: the contact page laid out as the design**, before the requirement is worded again: the logo at
  the top left as a link to the landing page, the title "Contact" at the top centre, a line with the email address,
  the form, and a link to LinkedIn at the bottom right. Replaced: the landing page's header and tagline in the same
  places; the page laid out as nordenbrink.fi/contact.
  [2026-11-10 14:20:06](DEVLOG/DEVLOG1.md#142006-the-three-pages-and-the-contact-server-a-first-prototype)
  [2026-11-17 17:53:32](DEVLOG/DEVLOG1.md#175332-the-landing-page-laid-out-as-the-new-design)
  [2026-11-17 19:05:30](DEVLOG/DEVLOG1.md#190530-the-contact-and-portfolio-pages-as-the-design-with-githubs-graph)
- **Requirement 8: messages are mailed through Resend.** A hidden field catches bots; each address may send 5
  messages in 10 minutes.
  [2026-11-10 14:20:06](DEVLOG/DEVLOG1.md#142006-the-three-pages-and-the-contact-server-a-first-prototype)
- **Requirement 8: the email address is optional**, as in the design. A message without one is mailed with nothing
  to reply to; one that is given must be valid.
  [2026-11-17 19:05:30](DEVLOG/DEVLOG1.md#190530-the-contact-and-portfolio-pages-as-the-design-with-githubs-graph)
- **Requirements 9 to 14: the catalogue is kept by hand.** `web/portfolio/projects.json` lists the projects, their
  tags and their lines of code per language.
  [2026-11-10 14:20:06](DEVLOG/DEVLOG1.md#142006-the-three-pages-and-the-contact-server-a-first-prototype)
- **Requirements 9 to 14: only public repositories of the account that are not forks.** Private repositories and
  forks are left out of the catalogue itself, not hidden by the page, as anyone can read the file.
  [2026-11-17 20:56:39](DEVLOG/DEVLOG1.md#205639-public-repositories-only-and-githubs-language-colours)
- **Requirement 10: search by the start of a tag**, or of a word in it, whatever the case.
  [2026-11-10 14:20:06](DEVLOG/DEVLOG1.md#142006-the-three-pages-and-the-contact-server-a-first-prototype)
- **Requirement 11: three ways to sort.** "Recently updated", the first, "Name" and "Size".
  [2026-11-10 14:20:06](DEVLOG/DEVLOG1.md#142006-the-three-pages-and-the-contact-server-a-first-prototype)
- **Requirement 12: filters by kind.** A project is kept when it has any chosen tag of each kind chosen in.
  [2026-11-10 14:20:06](DEVLOG/DEVLOG1.md#142006-the-three-pages-and-the-contact-server-a-first-prototype)
- **Requirements 9 to 13: the portfolio page laid out as the design**, with the search bar, the Sort by menu and the
  Filters button, which the design lacks, above the list in its style. Each project shows its name with GitHub's
  mark, its KLOC, description and tags, and "Last commit" with the date as day.month.year; its link opens in a new
  tab.
  [2026-11-17 19:05:30](DEVLOG/DEVLOG1.md#190530-the-contact-and-portfolio-pages-as-the-design-with-githubs-graph)
- **Requirement 14: the commit graph is GitHub's contribution graph** of the catalogue's account, as on its profile:
  a year of days by week in GitHub's five shades, with the months above and Mon, Wed and Fri beside. The server
  reads it, at most once an hour, from the page that GitHub's profile draws it from,
  `github.com/users/<account>/contributions`, which needs no token, and keeps the last good graph; one with no weeks
  or days is refused. The page asks the server when Overview is first opened and every 5 minutes. Replaced: 12 weeks
  of public GitHub events, fetched by the page; the graph fetched from GitHub's GraphQL API with a token.
  [2026-11-10 14:20:06](DEVLOG/DEVLOG1.md#142006-the-three-pages-and-the-contact-server-a-first-prototype)
  [2026-11-17 19:05:30](DEVLOG/DEVLOG1.md#190530-the-contact-and-portfolio-pages-as-the-design-with-githubs-graph)
  [2026-11-17 20:25:12](DEVLOG/DEVLOG1.md#202512-the-commit-graph-read-from-githubs-own-page-without-a-token)
- **Requirement 14: the pie names at most six languages.** With more, it names the five largest and puts the rest
  together as Other, so that the pie stays readable. Replaced: so that no two slices share a colour.
  [2026-11-17 19:05:30](DEVLOG/DEVLOG1.md#190530-the-contact-and-portfolio-pages-as-the-design-with-githubs-graph)
  [2026-11-17 20:56:39](DEVLOG/DEVLOG1.md#205639-public-repositories-only-and-githubs-language-colours)
- **Requirement 14: each language in the colour GitHub gives it**, in its slice of the pie and its square in the
  legend, and Other in the muted grey. The colours are kept in the catalogue's `colours`, copied from
  `github_languages.csv` of the `colour_codes` repository; a language without one is refused. Replaced: six
  colours of the page's own, in the order of the slices.
  [2026-11-17 19:05:30](DEVLOG/DEVLOG1.md#190530-the-contact-and-portfolio-pages-as-the-design-with-githubs-graph)
  [2026-11-17 20:56:39](DEVLOG/DEVLOG1.md#205639-public-repositories-only-and-githubs-language-colours)
- **Requirement 14: the table keeps the total and average KLOC**, not the design's six figures for the last 30
  days, for which the catalogue has no data.
  [2026-11-17 19:05:30](DEVLOG/DEVLOG1.md#190530-the-contact-and-portfolio-pages-as-the-design-with-githubs-graph)
- **The portfolio page's top bar** holds the logo as a link to the landing page and the title "Portfolio", as the
  contact page's does. Replaced: the header as a link, and the heading "Portfolio".
  [2026-11-10 14:20:06](DEVLOG/DEVLOG1.md#142006-the-three-pages-and-the-contact-server-a-first-prototype)
  [2026-11-17 19:05:30](DEVLOG/DEVLOG1.md#190530-the-contact-and-portfolio-pages-as-the-design-with-githubs-graph)

## Code and files

- **TypeScript is the language of the README's badge.** Rule 5 allows TypeScript, CSS and HTML only.
  [2026-11-10 12:08:36](DEVLOG/DEVLOG1.md#120836-the-project-set-up-from-the-template)
- **No framework and no bundler.** `tsc` compiles `src/` into `web/js/`; Node.js 26 runs the server's TypeScript as
  it is.
  [2026-11-10 14:20:06](DEVLOG/DEVLOG1.md#142006-the-three-pages-and-the-contact-server-a-first-prototype)
- **TypeScript 6.0, not 7.0**, since 7.0 has no compiler API for Tests 64 and 65.
  [2026-11-10 14:20:06](DEVLOG/DEVLOG1.md#142006-the-three-pages-and-the-contact-server-a-first-prototype)
- **The server behind a proxy.** It listens on 127.0.0.1 and takes the visitor's address from the last entry of
  `X-Forwarded-For`.
  [2026-11-10 14:20:06](DEVLOG/DEVLOG1.md#142006-the-three-pages-and-the-contact-server-a-first-prototype)
- **The website runs on a Raspberry Pi**, at nordenbrink.fi, with its server, so the commit graph and the contact form
  work there.
  [2026-11-17 20:56:39](DEVLOG/DEVLOG1.md#205639-public-repositories-only-and-githubs-language-colours)
- **The design's colours on every page**, set once in `web/site.css`, but for two changed to meet AA: the orange in
  light mode, `#a6500f`, and the blue in dark mode, `#5f7bcd`. Replaced: all of the design's colours as they
  were; the design's colours on the landing page only, in `web/landing.css`.
  [2026-11-17 17:53:32](DEVLOG/DEVLOG1.md#175332-the-landing-page-laid-out-as-the-new-design)
  [2026-11-17 18:01:50](DEVLOG/DEVLOG1.md#180150-the-landing-pages-colours-at-wcag-22-aa)
  [2026-11-17 19:05:30](DEVLOG/DEVLOG1.md#190530-the-contact-and-portfolio-pages-as-the-design-with-githubs-graph)
- **The server's answers.** `/api/contact` answers `{}` when a message is sent, or `{ error }`; the page reads the
  HTTP status. `/api/commit-graph` answers the calendar in the names of GitHub's API, or `{ error }`. Replaced: an
  answer that carries only `error`.
  [2026-11-10 14:20:06](DEVLOG/DEVLOG1.md#142006-the-three-pages-and-the-contact-server-a-first-prototype)
  [2026-11-17 19:05:30](DEVLOG/DEVLOG1.md#190530-the-contact-and-portfolio-pages-as-the-design-with-githubs-graph)
  [2026-11-17 20:25:12](DEVLOG/DEVLOG1.md#202512-the-commit-graph-read-from-githubs-own-page-without-a-token)
- **`server/mailer.ts` is part of `server/contact.ts`**, so that `server/` holds 7 files with `github.ts`
  (Rule 14).
  [2026-11-17 19:05:30](DEVLOG/DEVLOG1.md#190530-the-contact-and-portfolio-pages-as-the-design-with-githubs-graph)
- **The page never calls GitHub.** Its Content-Security-Policy allows the website itself only.
  [2026-11-17 19:05:30](DEVLOG/DEVLOG1.md#190530-the-contact-and-portfolio-pages-as-the-design-with-githubs-graph)
- **The marks of LinkedIn and GitHub are files**, `linkedin.svg` and `github.svg` (Octicons, MIT), as the
  Content-Security-Policy blocks the design's `data:` images.
  [2026-11-17 19:05:30](DEVLOG/DEVLOG1.md#190530-the-contact-and-portfolio-pages-as-the-design-with-githubs-graph)

## Tests

- **Playwright in Chromium**, for the browser tests, at five screen sizes from a phone to a desktop.
  [2026-11-10 14:20:06](DEVLOG/DEVLOG1.md#142006-the-three-pages-and-the-contact-server-a-first-prototype)
- **Coverage through source maps.** c8 writes LCOV from Node's coverage and from Chromium's, mapped back to `src/`.
  [2026-11-10 14:20:06](DEVLOG/DEVLOG1.md#142006-the-three-pages-and-the-contact-server-a-first-prototype)
- **No test for limits that no requirement sets** (Rule 25): the size of a message and the number per address.
  [2026-11-10 14:20:06](DEVLOG/DEVLOG1.md#142006-the-three-pages-and-the-contact-server-a-first-prototype)

## Documents

- **The project is called portfolioshowoff**, after its repository on GitHub, `cnordenb/portfolioshowoff`.
  [2026-11-10 12:08:36](DEVLOG/DEVLOG1.md#120836-the-project-set-up-from-the-template)
- **The description is read from the requirements** until one is given: a portfolio website with a landing page,
  a portfolio page and a contact page.
  [2026-11-10 12:08:36](DEVLOG/DEVLOG1.md#120836-the-project-set-up-from-the-template)
- **Rule 2 names the chief developer by full name and GitHub account**, the name as `LICENSE` holds it.
  [2026-11-10 12:08:36](DEVLOG/DEVLOG1.md#120836-the-project-set-up-from-the-template)
- **`MAINTAINER.md` starts with adding a project to the portfolio**, the most common task.
  [2026-11-10 14:20:06](DEVLOG/DEVLOG1.md#142006-the-three-pages-and-the-contact-server-a-first-prototype)
- **The website is opened through `npm start`**, at http://127.0.0.1:3000/, never as files or through a
  server of files only such as VS Code's Live Server, as `README.md` and `MAINTAINER.md` say: the commit graph and
  the contact form need the website's server.
  [2026-11-17 20:29:39](DEVLOG/DEVLOG1.md#202939-the-website-opened-through-its-own-server-as-the-guides-now-say)
