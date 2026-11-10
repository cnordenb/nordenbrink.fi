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
  logo and `server/.env.example` are data (Rule 26), and Test 58 allows them.
  [2026-11-10 14:20:06](DEVLOG/DEVLOG1.md#142006-the-three-pages-and-the-contact-server-a-first-prototype)
- **Rules 15 and 32: a folder and an `index.html` for each page.** Each page is a folder of `web/` with its own
  `index.html`, as Rule 15 now allows, and `check-rules.sh` allows it too.
  [2026-11-10 14:20:06](DEVLOG/DEVLOG1.md#142006-the-three-pages-and-the-contact-server-a-first-prototype)
- **Rule 25: no accessibility tests** until a rule or requirement asks for accessibility. axe-core was run once by
  hand.
  [2026-11-10 14:20:06](DEVLOG/DEVLOG1.md#142006-the-three-pages-and-the-contact-server-a-first-prototype)
- **Rule 28: the 14 kB are gzipped.** Everything the landing page loads, each file gzipped, adds up to at most
  14 000 bytes (Test 40).
  [2026-11-10 14:20:06](DEVLOG/DEVLOG1.md#142006-the-three-pages-and-the-contact-server-a-first-prototype)
- **Rule 30: the same parts and layout at every screen size.** Only the sizes scale with the screen (Test 55).
  [2026-11-10 14:20:06](DEVLOG/DEVLOG1.md#142006-the-three-pages-and-the-contact-server-a-first-prototype)
## Requirements, and how they are read

- **Requirement 2: the logo from /brand/.** `web/logo.svg` is a copy of nordenbrink.fi/brand/logo.svg, since
  nordenbrink.fi/brands/logo.svg answers 404.
  [2026-11-10 14:20:06](DEVLOG/DEVLOG1.md#142006-the-three-pages-and-the-contact-server-a-first-prototype)
- **Requirement 6: six adjectives.** Maintainable, Accessible, Secure, Tested, Sustainable and Usable, one every
  3 seconds, with a fade of 0.4 seconds. The word stays when the device asks to reduce motion.
  [2026-11-10 14:20:06](DEVLOG/DEVLOG1.md#142006-the-three-pages-and-the-contact-server-a-first-prototype)
- **Requirement 7: the Portfolio button filled with the accent colour**, the Contact button not.
  [2026-11-10 14:20:06](DEVLOG/DEVLOG1.md#142006-the-three-pages-and-the-contact-server-a-first-prototype)
- **Requirement 8: the contact page as nordenbrink.fi/contact**, without its picture of the email address and its
  footer. Messages are mailed through Resend; a hidden field catches bots; each address may send 5 messages in
  10 minutes.
  [2026-11-10 14:20:06](DEVLOG/DEVLOG1.md#142006-the-three-pages-and-the-contact-server-a-first-prototype)
- **Requirements 9 to 14: the catalogue is kept by hand.** `web/portfolio/projects.json` lists the projects, their
  tags and their lines of code per language.
  [2026-11-10 14:20:06](DEVLOG/DEVLOG1.md#142006-the-three-pages-and-the-contact-server-a-first-prototype)
- **Requirement 10: search by the start of a tag**, or of a word in it, whatever the case.
  [2026-11-10 14:20:06](DEVLOG/DEVLOG1.md#142006-the-three-pages-and-the-contact-server-a-first-prototype)
- **Requirement 11: three ways to sort.** "Recently updated", the first, "Name" and "Size".
  [2026-11-10 14:20:06](DEVLOG/DEVLOG1.md#142006-the-three-pages-and-the-contact-server-a-first-prototype)
- **Requirement 12: filters by kind.** A project is kept when it has any chosen tag of each kind chosen in.
  [2026-11-10 14:20:06](DEVLOG/DEVLOG1.md#142006-the-three-pages-and-the-contact-server-a-first-prototype)
- **Requirement 14: the commit graph is 12 weeks of public GitHub events** of the catalogue's account, fetched when
  Overview is first opened and again every 5 minutes. A push without its number of commits counts as one.
  [2026-11-10 14:20:06](DEVLOG/DEVLOG1.md#142006-the-three-pages-and-the-contact-server-a-first-prototype)
- **The portfolio page's bar.** It holds the header as a link to the landing page, and the heading "Portfolio".
  [2026-11-10 14:20:06](DEVLOG/DEVLOG1.md#142006-the-three-pages-and-the-contact-server-a-first-prototype)

## Code and files

- **TypeScript is the language of the README's badge.** Rule 5 allows TypeScript, CSS and HTML only.
  [2026-11-10 12:08:36](DEVLOG/DEVLOG1.md#120836-the-project-set-up-from-the-template)
- **No framework and no bundler.** `tsc` compiles `src/` into `web/js/`; Node.js 26 runs the server's TypeScript as
  it is.
  [2026-11-10 14:20:06](DEVLOG/DEVLOG1.md#142006-the-three-pages-and-the-contact-server-a-first-prototype)
- **TypeScript 6.0, not 7.0**, since 7.0 has no compiler API for Tests 59 and 60.
  [2026-11-10 14:20:06](DEVLOG/DEVLOG1.md#142006-the-three-pages-and-the-contact-server-a-first-prototype)
- **The server behind a proxy.** It listens on 127.0.0.1 and takes the visitor's address from the last entry of
  `X-Forwarded-For`.
  [2026-11-10 14:20:06](DEVLOG/DEVLOG1.md#142006-the-three-pages-and-the-contact-server-a-first-prototype)
- **The server's answer carries only `error`.** It is `{}` when a message is sent; the page reads the HTTP status.
  [2026-11-10 14:20:06](DEVLOG/DEVLOG1.md#142006-the-three-pages-and-the-contact-server-a-first-prototype)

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
