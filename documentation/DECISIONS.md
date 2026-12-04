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
- **Rule 5: data is not code.** The code is TypeScript, CSS and HTML. The settings in JSON, the SVG logo and marks,
  the email picture in PNG and `server/.env.example` are data (Rule 26), and Test 97 allows them.
  [2026-11-10 14:20:06](DEVLOG/DEVLOG1.md#142006-the-three-pages-and-the-contact-server-a-first-prototype)
  [2026-11-23 19:59:12](DEVLOG/DEVLOG2.md#195912-the-catalogue-read-from-github-the-landing-page-always-dark-the-code-graph-and-the-email-picture)
- **Rule 31: the landing page is always dark**, whatever the device prefers, as was asked for; the portfolio and
  contact pages follow the device. The rule now says so. Replaced: the rule left as it was.
  [2026-11-23 19:59:12](DEVLOG/DEVLOG2.md#195912-the-catalogue-read-from-github-the-landing-page-always-dark-the-code-graph-and-the-email-picture)
  [2026-11-23 20:21:29](DEVLOG/DEVLOG2.md#202129-tags-from-the-languages-the-counter-used-as-it-is-and-rule-31-reworded)
- **Rule 25: every requirement has at least one test**, and each test names the requirement it covers in
  `TESTS.md`. Replaced: what was asked for tested under the requirement it added to, until `REQUIREMENTS.md` worded
  it.
  [2026-11-23 19:59:12](DEVLOG/DEVLOG2.md#195912-the-catalogue-read-from-github-the-landing-page-always-dark-the-code-graph-and-the-email-picture)
  [2026-11-30 13:51:20](DEVLOG/DEVLOG3.md#135120-every-requirement-tested-eight-adjectives-three-messages-a-day)
- **Rules 15 and 32: a folder and an `index.html` for each page.** Each page is a folder of `web/` with its own
  `index.html`, as Rule 15 now allows, and `check-rules.sh` allows it too.
  [2026-11-10 14:20:06](DEVLOG/DEVLOG1.md#142006-the-three-pages-and-the-contact-server-a-first-prototype)
- **Rule 38: WCAG 2.2 AA, tested by axe-core** once a page, in light and dark mode, the portfolio page on both
  tabs (Tests 93 to 95). Text whose contrast axe-core cannot judge fails too, but for text inside a drawn chart,
  which it can never judge; the rain is hidden while it looks, as Requirement 21 keeps it from behind the text.
  axe-core 4.14.1 is a development tool, added by `npm update axe-core --package-lock-only` and `npm ci` (Rule 33).
  Replaced: no accessibility tests until a rule or requirement asked for accessibility.
  [2026-11-10 14:20:06](DEVLOG/DEVLOG1.md#142006-the-three-pages-and-the-contact-server-a-first-prototype)
  [2026-11-30 14:18:27](DEVLOG/DEVLOG3.md#141827-a-day-in-helsinki-the-commit-graph-daily-and-wcag-22-aa-tested)
- **The landing page's header and tagline lie above its middle grid** (`z-index: 1`), so that axe-core can judge
  their contrast; nothing on the page moves.
  [2026-11-30 14:18:27](DEVLOG/DEVLOG3.md#141827-a-day-in-helsinki-the-commit-graph-daily-and-wcag-22-aa-tested)
- **Rule 35 is checked by `check-rules.sh`**: a numbered requirement, with the lines that continue it, fails
  unless it has the word "will".
  [2026-11-30 14:18:27](DEVLOG/DEVLOG3.md#141827-a-day-in-helsinki-the-commit-graph-daily-and-wcag-22-aa-tested)
- **Rule 28: the 14 kB are gzipped.** Everything the landing page loads, each file gzipped, adds up to at most
  14 000 bytes (Test 64).
  [2026-11-10 14:20:06](DEVLOG/DEVLOG1.md#142006-the-three-pages-and-the-contact-server-a-first-prototype)
- **Rule 30: the same parts and layout at every screen size.** Only the sizes scale with the screen (Test 91).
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
- **Rule 14 does not apply to `server/`**, as the rule now says, and `check-rules.sh` leaves the folder out.
  [2026-11-20 17:52:12](DEVLOG/DEVLOG2.md#175212-server-exempt-from-rule-14-and-the-plan-with-the-contact-server-known)
- **Rule 25: one check may compare cases of one thing**, as Test 10 compares six languages and seven in one
  assertion, the two sides of where Other begins, and Test 84 a first month with 3 weeks of room and one with 2.
  [2026-11-17 19:05:30](DEVLOG/DEVLOG1.md#190530-the-contact-and-portfolio-pages-as-the-design-with-githubs-graph)
- **Rule 33: the guides say `npm ci`, and agents are denied `npm install`**, with `npm i` and `npm add`, which do
  the same, by `.claude/settings.json`.
  [2026-11-20 07:00:22](DEVLOG/DEVLOG2.md#070022-the-tools-installed-with-npm-ci-only)
- **Rule 33 is checked by `check-rules.sh`**: a line that names `npm install`, `npm i` or `npm add` fails (Rule 33)
  unless it names Rule 33 too. The log and `.claude/settings.json` are not searched.
  [2026-11-20 07:04:28](DEVLOG/DEVLOG2.md#070428-rule-33-checked-by-the-script-and-a-way-to-change-a-tools-version)
- **Rule 33 forbids `npm install` in every form**, also with `--package-lock-only` (Rule 33). A tool's version is
  changed in `package.json`, then `npm update` with the tool's name and `--package-lock-only`, then `npm ci`.
  Replaced: `npm update` without the tool's name, which also moves packages the other tools depend on.
  [2026-11-20 07:04:28](DEVLOG/DEVLOG2.md#070428-rule-33-checked-by-the-script-and-a-way-to-change-a-tools-version)
  [2026-11-20 07:08:31](DEVLOG/DEVLOG2.md#070831-a-tools-version-changed-by-the-tools-name-tried-on-the-project)
- **Rules 34 to 37 are the template's Rules 27 to 30**, on how a requirement is written, renumbered as 27 to 33 were
  taken. One thing (Rule 34) is one property of one part: its text, its place, what it leads to or what it does.
  A non-functional requirement (Rule 37) says how well, not what; such demands are rules or decisions.
  [2026-11-30 13:19:47](DEVLOG/DEVLOG3.md#131947-rules-for-the-requirements-and-a-draft-of-the-requirements)

## Requirements, and how they are read

- **Requirements are named by the numbers of 2026-11-30.** Decisions taken before then name them as they were
  numbered then, where they have not been named again since.
  [2026-11-30 13:51:20](DEVLOG/DEVLOG3.md#135120-every-requirement-tested-eight-adjectives-three-messages-a-day)
- **Requirement 3 is tested against a copy of nordenbrink.fi/brand/logo.svg**, `tests/browser/brand-logo.svg`:
  drawn at 200 px, the blue of the two must overlap by at least 90 % (Test 43). They overlap by 94 %.
  [2026-11-30 13:51:20](DEVLOG/DEVLOG3.md#135120-every-requirement-tested-eight-adjectives-three-messages-a-day)
- **Requirement 44 and skills: on ice.** Whether a project's tags come from its GitHub topics too, so that a
  search for "CI/CD" can find one, is left for later; Tests 2 and 3 stay meanwhile.
  [2026-11-30 14:18:27](DEVLOG/DEVLOG3.md#141827-a-day-in-helsinki-the-commit-graph-daily-and-wcag-22-aa-tested)
- **Requirements 42, 46 and 64 are functional**: each says what the server does, and can be judged by yes or no
  (Rule 37).
  [2026-11-30 14:18:27](DEVLOG/DEVLOG3.md#141827-a-day-in-helsinki-the-commit-graph-daily-and-wcag-22-aa-tested)
- **The search bar reads "Search by tech or skill, eg. "Rust" or "CI/CD"",** and is named "Search by tech or
  skill" for screen readers; Rust, as no project is in Python. Replaced: "Python", as Requirement 47 words it.
  [2026-11-30 13:51:20](DEVLOG/DEVLOG3.md#135120-every-requirement-tested-eight-adjectives-three-messages-a-day)
  [2026-12-03 15:44:42](DEVLOG/DEVLOG4.md#154442-rust-as-the-search-bars-example-and-the-website-live)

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
- **The landing page's background has the rain**, though no requirement asks for it yet: green signs lit by falling
  light, drawn by `src/rain.ts`, and none for a device set to reduce motion.
  [2026-11-20 07:18:31](DEVLOG/DEVLOG2.md#071831-rain-in-the-landing-pages-background)
- **The rain is never drawn behind text, the logo or a button**, so every text keeps its AA contrast, and it fades
  within three signs of them.
  [2026-11-20 07:18:31](DEVLOG/DEVLOG2.md#071831-rain-in-the-landing-pages-background)
  [2026-11-20 11:29:48](DEVLOG/DEVLOG2.md#112948-rain-with-the-references-glyphs-colours-and-glow)
- **The rain is made to look as that of github.com/Rezmason/matrix, the reference**: signs standing still in a
  grid, lit by waves of light that fall down the columns, each wave with a pale tip; and the reference's glyphs,
  colours, glow and size. A sign is 24 px, and a screen has at most 80 along its longer side. The light falls a
  fifth slower than the reference's: `fallSpeed` is 0.24, where the reference has 0.3. Replaced: the reference's
  own speed; signs of 32 px, with light at half the reference's speed; drops that draw signs as they fall, a row
  every 120 ms.
  [2026-11-20 07:27:23](DEVLOG/DEVLOG2.md#072723-rain-twice-as-big-and-twice-as-slow)
  [2026-11-20 07:37:03](DEVLOG/DEVLOG2.md#073703-rain-as-in-rezmasonmatrix-still-signs-lit-by-falling-light)
  [2026-11-20 11:29:48](DEVLOG/DEVLOG2.md#112948-rain-with-the-references-glyphs-colours-and-glow)
  [2026-11-20 14:36:37](DEVLOG/DEVLOG2.md#143637-rain-a-fifth-slower-and-slightly-fainter-than-the-reference)
- **The rain is drawn with canvas 2D, not with WebGL as the reference is**: the reference's shaders are GLSL and
  its glyphs a PNG texture of 86 kB, which Rule 5 does not allow and Rule 28's 14 kB have no room for. Its glyphs
  are traced into `web/glyphs.svg`, from its texture where its SVG source differs, and its bloom is made as glow
  from five small pictures stretched over the screen. Replaced: no bloom, and the device's own katakana.
  [2026-11-20 07:37:03](DEVLOG/DEVLOG2.md#073703-rain-as-in-rezmasonmatrix-still-signs-lit-by-falling-light)
  [2026-11-20 11:29:48](DEVLOG/DEVLOG2.md#112948-rain-with-the-references-glyphs-colours-and-glow)
- **The rain is slightly fainter than the reference**: `.rain` in `web/landing.css` has an `opacity` of 0.85, in
  whatever the device prefers. Replaced: full strength, as the reference; half strength, the `opacity` of 0.5.
  [2026-11-20 07:18:31](DEVLOG/DEVLOG2.md#071831-rain-in-the-landing-pages-background)
  [2026-11-20 11:29:48](DEVLOG/DEVLOG2.md#112948-rain-with-the-references-glyphs-colours-and-glow)
  [2026-11-20 14:36:37](DEVLOG/DEVLOG2.md#143637-rain-a-fifth-slower-and-slightly-fainter-than-the-reference)
  [2026-11-23 19:59:12](DEVLOG/DEVLOG2.md#195912-the-catalogue-read-from-github-the-landing-page-always-dark-the-code-graph-and-the-email-picture)
- **The landing page is always dark, on black**, as the reference's: it links `web/dark.css` whatever the device
  prefers, and `.landing` in `web/landing.css` sets `--bg` to `#000000` for that page alone. The portfolio and
  contact pages keep `#141517` in dark mode. Replaced: the rain on the website's own dark background; black in
  dark mode only.
  [2026-11-20 11:29:48](DEVLOG/DEVLOG2.md#112948-rain-with-the-references-glyphs-colours-and-glow)
  [2026-11-20 14:28:15](DEVLOG/DEVLOG2.md#142815-black-behind-the-rain-in-dark-mode)
  [2026-11-23 19:59:12](DEVLOG/DEVLOG2.md#195912-the-catalogue-read-from-github-the-landing-page-always-dark-the-code-graph-and-the-email-picture)
- **The rain has no light mode**, as the reference has none. Replaced: in light mode, green ink with a soft green
  glow, darker the brighter the reference would be.
  [2026-11-20 11:29:48](DEVLOG/DEVLOG2.md#112948-rain-with-the-references-glyphs-colours-and-glow)
  [2026-11-23 19:59:12](DEVLOG/DEVLOG2.md#195912-the-catalogue-read-from-github-the-landing-page-always-dark-the-code-graph-and-the-email-picture)
- **The rain has no film grain.** The reference's dither is left out, but for what it does to the glow, which ends
  close to the signs.
  [2026-11-20 11:29:48](DEVLOG/DEVLOG2.md#112948-rain-with-the-references-glyphs-colours-and-glow)
- **Rule 25: the rain is tested as Requirements 20 to 22 ask**: green (Test 60), never behind the parts (Test 61),
  and none with reduced motion (Test 62). How it looks is not tested. Replaced: no test for the rain.
  [2026-11-20 07:18:31](DEVLOG/DEVLOG2.md#071831-rain-in-the-landing-pages-background)
  [2026-11-30 13:51:20](DEVLOG/DEVLOG3.md#135120-every-requirement-tested-eight-adjectives-three-messages-a-day)
- **Requirement 10: eight adjectives.** Maintainable, Accessible, Secure, Tested, Sustainable, Usable, Robust and
  Available, as Requirement 10 lists them, a new one every 2.6 seconds, each fading out and in over 0.4 seconds,
  in one cell aligned right so the line does not move.
  The line ends "by default." with a full stop, as Requirement 6 now says. The word stays when the device asks to
  reduce motion. Replaced: one every 3 seconds; six adjectives, without Robust and Available.
  [2026-11-10 14:20:06](DEVLOG/DEVLOG1.md#142006-the-three-pages-and-the-contact-server-a-first-prototype)
  [2026-11-17 17:53:32](DEVLOG/DEVLOG1.md#175332-the-landing-page-laid-out-as-the-new-design)
  [2026-11-17 18:01:50](DEVLOG/DEVLOG1.md#180150-the-landing-pages-colours-at-wcag-22-aa)
  [2026-11-30 13:51:20](DEVLOG/DEVLOG3.md#135120-every-requirement-tested-eight-adjectives-three-messages-a-day)
- **The intro line's word is turned by the timer alone**, never by the end of a fade, which a tab in the background
  does not run; the fade's length is read from `web/landing.css`. Replaced: the next word shown at `transitionend`.
  [2026-12-03 15:58:37](DEVLOG/DEVLOG4.md#155837-the-intro-lines-word-turned-by-the-timer-alone)
- **Requirement 19: the Portfolio button lettered in dark orange**, the Contact button in black; every button in the
  style of Windows XP's Olive Green theme, with its colours, in light and dark mode alike, its shading drawn with
  inset shadows on a solid face so that axe-core can judge the contrast; 100 by 28 pixels, lettered in Tahoma at 11
  pixels, all 1.15 times as big, a little heavier than the theme's, and a darker grey than its white. Replaced: the Portfolio button outlined and
  lettered in orange, the Contact button in the colour of the text, both round, without a background; before that,
  the Portfolio button filled with the accent colour.
  [2026-11-10 14:20:06](DEVLOG/DEVLOG1.md#142006-the-three-pages-and-the-contact-server-a-first-prototype)
  [2026-11-17 17:53:32](DEVLOG/DEVLOG1.md#175332-the-landing-page-laid-out-as-the-new-design)
  [2026-12-03 16:23:43](DEVLOG/DEVLOG4.md#162343-the-buttons-in-the-style-of-windows-xps-olive-green)
  [2026-12-03 16:44:56](DEVLOG/DEVLOG4.md#164456-browse-sorted-by-size-without-projects-under-05-kloc-and-the-buttons-darker-at-100-to-28)
  [2026-12-03 17:01:35](DEVLOG/DEVLOG4.md#170135-the-buttons-100-by-28-pixels-in-tahoma-at-11-pixels-and-test-54-steady)
  [2026-12-03 17:22:03](DEVLOG/DEVLOG4.md#172203-the-buttons-darker-grey-and-their-labels-heavier)
  [2026-12-03 17:34:31](DEVLOG/DEVLOG4.md#173431-the-buttons-15-bigger-in-the-same-proportions)
- **Requirement 8: the contact page laid out as the design**, before the requirement is worded again: the logo at
  the top left as a link to the landing page, the title "Contact" at the top centre, a line with the email address,
  the form, and a link to LinkedIn at the bottom right. Replaced: the landing page's header and tagline in the same
  places; the page laid out as nordenbrink.fi/contact.
  [2026-11-10 14:20:06](DEVLOG/DEVLOG1.md#142006-the-three-pages-and-the-contact-server-a-first-prototype)
  [2026-11-17 17:53:32](DEVLOG/DEVLOG1.md#175332-the-landing-page-laid-out-as-the-new-design)
  [2026-11-17 19:05:30](DEVLOG/DEVLOG1.md#190530-the-contact-and-portfolio-pages-as-the-design-with-githubs-graph)
- **Requirements 29 and 35: messages are mailed through Resend.** A hidden field catches bots; each address may
  send 3 messages a calendar day, the day as it is in Helsinki (Europe/Helsinki), every attempt from it counted.
  The contact server that goes live is changed to the same limit, as `DEPLOYMENT.md` says. Replaced: 5 messages in
  10 minutes; 3 in any 24 hours.
  [2026-11-10 14:20:06](DEVLOG/DEVLOG1.md#142006-the-three-pages-and-the-contact-server-a-first-prototype)
  [2026-11-30 13:51:20](DEVLOG/DEVLOG3.md#135120-every-requirement-tested-eight-adjectives-three-messages-a-day)
  [2026-11-30 14:18:27](DEVLOG/DEVLOG3.md#141827-a-day-in-helsinki-the-commit-graph-daily-and-wcag-22-aa-tested)
- **Requirement 8: the email address is shown as a picture**, `web/contact/email.png`, and not written in the page
  nor linked with `mailto:`, so that it is not gathered as easily; its alt text says it in words. The picture is
  drawn from the contact page itself by `npm run email-image`. That it cannot be clicked or copied was accepted.
  Replaced: the address written as a link.
  [2026-11-17 19:05:30](DEVLOG/DEVLOG1.md#190530-the-contact-and-portfolio-pages-as-the-design-with-githubs-graph)
  [2026-11-23 19:59:12](DEVLOG/DEVLOG2.md#195912-the-catalogue-read-from-github-the-landing-page-always-dark-the-code-graph-and-the-email-picture)
  [2026-11-23 20:21:29](DEVLOG/DEVLOG2.md#202129-tags-from-the-languages-the-counter-used-as-it-is-and-rule-31-reworded)
- **Requirement 8: the message box can be dragged taller**, never shorter than it starts, and never so tall that
  the send button leaves the screen; `web/contact/contact.css` does it without a script.
  [2026-11-23 19:59:12](DEVLOG/DEVLOG2.md#195912-the-catalogue-read-from-github-the-landing-page-always-dark-the-code-graph-and-the-email-picture)
- **Requirement 8: the email address is optional**, as in the design. A message without one is mailed with nothing
  to reply to; one that is given must be valid.
  [2026-11-17 19:05:30](DEVLOG/DEVLOG1.md#190530-the-contact-and-portfolio-pages-as-the-design-with-githubs-graph)
- **Requirements 9 to 14: the server makes the catalogue from GitHub**, once a day and without a token: a project's
  name, description, address and last push are GitHub's, word for word, its lines those repo-kloc-counter counts,
  counted again only after a push. The server serves it at `/api/catalogue` and keeps it, with every count, over
  a restart in a JSON file: `server/catalogue.json`, left out by Git, or the file `CATALOGUE_FILE` names.
  Replaced: the catalogue kept by hand, in `web/portfolio/projects.json`; kept only when `CATALOGUE_FILE` was set.
  [2026-11-10 14:20:06](DEVLOG/DEVLOG1.md#142006-the-three-pages-and-the-contact-server-a-first-prototype)
  [2026-11-23 19:59:12](DEVLOG/DEVLOG2.md#195912-the-catalogue-read-from-github-the-landing-page-always-dark-the-code-graph-and-the-email-picture)
  [2026-11-23 20:21:29](DEVLOG/DEVLOG2.md#202129-tags-from-the-languages-the-counter-used-as-it-is-and-rule-31-reworded)
  [2026-11-30 23:57:37](DEVLOG/DEVLOG3.md#235737-the-portfolio-page-ready-at-once-the-kloc-kept-in-a-json-file)
- **A project's tags are its languages with at least 5% of its lines, at most 3, and the topics the settings
  spell**: a repository's GitHub topics named in `frameworks` or `technologies` of `server/github.json` are its
  framework and technology tags, as spelled there, such as `"nodejs": "Node.js"`; other topics are left out.
  Replaced: its main language only; before that, a project's only tag is its main language, and GitHub's topics are
  not read.
  [2026-11-23 19:59:12](DEVLOG/DEVLOG2.md#195912-the-catalogue-read-from-github-the-landing-page-always-dark-the-code-graph-and-the-email-picture)
  [2026-11-23 20:21:29](DEVLOG/DEVLOG2.md#202129-tags-from-the-languages-the-counter-used-as-it-is-and-rule-31-reworded)
  [2026-12-01 12:11:34](DEVLOG/DEVLOG3.md#121134-a-stack-and-a-fuller-size-table-in-overview-tags-from-githubs-topics)
  [2026-12-03 14:35:10](DEVLOG/DEVLOG4.md#143510-up-to-three-languages-a-project-named-beside-their-logos-and-forgejos-own-oranges)
- **A project's tag does not wait for its lines** (Requirement 44): a project not counted, as when `KLOC_COUNTER`
  is not set or the count failed, has its main language with 0 lines, and a language without lines has no slice
  in the pie chart. Replaced: a project without a count had no tag.
  [2026-11-30 20:57:09](DEVLOG/DEVLOG3.md#205709-a-projects-tag-shown-before-its-lines-are-counted)
- **Requirements 9 to 14: only public repositories of the account that are not forks, nor named in `hidden`** of
  `server/github.json`, which names Junction2026_Sargas and the repository of the account's profile. The server
  leaves the others out; the page does not hide them, as anyone can read what the server answers.
  [2026-11-17 20:56:39](DEVLOG/DEVLOG1.md#205639-public-repositories-only-and-githubs-language-colours)
  [2026-11-23 19:59:12](DEVLOG/DEVLOG2.md#195912-the-catalogue-read-from-github-the-landing-page-always-dark-the-code-graph-and-the-email-picture)
  [2026-11-23 20:21:29](DEVLOG/DEVLOG2.md#202129-tags-from-the-languages-the-counter-used-as-it-is-and-rule-31-reworded)
- **repo-kloc-counter is used as it is, and a project's lines are shared out by GitHub's bytes per language**: with
  each count the server reads the repository's languages from GitHub, and the largest takes what rounding leaves, so
  the total stays the counter's. Replaced: all of a project's lines under its main language, the pie chart of main
  languages; before that, so only until the counter counts each language.
  [2026-11-23 19:59:12](DEVLOG/DEVLOG2.md#195912-the-catalogue-read-from-github-the-landing-page-always-dark-the-code-graph-and-the-email-picture)
  [2026-11-23 20:21:29](DEVLOG/DEVLOG2.md#202129-tags-from-the-languages-the-counter-used-as-it-is-and-rule-31-reworded)
  [2026-12-03 14:35:10](DEVLOG/DEVLOG4.md#143510-up-to-three-languages-a-project-named-beside-their-logos-and-forgejos-own-oranges)
- **The portfolio page's tabs and box are at most 74rem wide**, centred, the width of a reference's dashed red
  frame, 1184 px on a screen 1914 px wide. Replaced: at most 105.5rem, from an earlier reference's red rectangle.
  [2026-11-30 23:37:24](DEVLOG/DEVLOG3.md#233724-the-portfolio-page-wider-and-browses-scrollbar-always-shown)
  [2026-12-03 17:42:05](DEVLOG/DEVLOG4.md#174205-the-portfolio-pages-box-at-most-74rem-wide)
- **Browse's scrollbar is drawn by the page, 30px wide**, twice Chromium's 15px: a track and a thumb beside the
  list, with 0.75rem before them, the browser's own hidden, so it is always shown, the same on hover and in every
  browser, and hides no part of a project. Test 75 checks it, as a regression test. Replaced: the browser's
  scrollbar, which in Chromium and Firefox on Windows lay over the list and showed only on hover; then
  `::-webkit-scrollbar`, which Firefox does not read.
  [2026-11-30 23:37:24](DEVLOG/DEVLOG3.md#233724-the-portfolio-page-wider-and-browses-scrollbar-always-shown)
  [2026-12-01 00:53:44](DEVLOG/DEVLOG3.md#005344-browses-scrollbar-drawn-by-the-page-in-every-browser)
- **The portfolio page's link to GitHub is in the bottom bar**, below the tabs, where the contact page has
  LinkedIn's. Replaced: at the foot of the Overview tab.
  [2026-11-17 19:05:30](DEVLOG/DEVLOG1.md#190530-the-contact-and-portfolio-pages-as-the-design-with-githubs-graph)
  [2026-11-23 19:59:12](DEVLOG/DEVLOG2.md#195912-the-catalogue-read-from-github-the-landing-page-always-dark-the-code-graph-and-the-email-picture)
- **Requirement 14: Overview shows the code graph**, the lines of code per day on the account's profile. The
  server fetches its picture from the address in `server/github.json`, at most once an hour, reads each day's lines
  from it, and serves those at `/api/code-graph`. The page draws them as the commit graph is drawn, in its own
  colours and font, in light and dark mode, and leaves out the picture's heading, its list of languages and its two
  rings of languages, as the Languages card shows the languages. Replaced: the picture shown as it is, dark in both
  modes, which grew with the box's width, its text with it.
  [2026-11-23 19:59:12](DEVLOG/DEVLOG2.md#195912-the-catalogue-read-from-github-the-landing-page-always-dark-the-code-graph-and-the-email-picture)
  [2026-12-01 10:28:34](DEVLOG/DEVLOG3.md#102834-overview-without-scrolling-its-graphs-drawn-to-the-size-of-their-box)
- **Overview fits its box without scrolling** on screens 48rem wide or wider: Languages, Size and Stack; the commit
  graph; and the code graph in the height left. Below 64rem Size has a row of its own. All its text is one size,
  0.875rem, the graphs' too, as they are drawn a pixel to a pixel, to the width of their box, the commit graph's squares
  10 to 30 pixels. On narrower screens, as a phone, Overview scrolls, and the commit graph scrolls sideways. Test 86
  checks it, as a regression test. Replaced: graphs scaled to the box's width, their text with them, and Overview
  scrolling on every screen; Languages and Size, 2 to 1, in the first row.
  [2026-12-01 10:28:34](DEVLOG/DEVLOG3.md#102834-overview-without-scrolling-its-graphs-drawn-to-the-size-of-their-box)
  [2026-12-01 12:11:34](DEVLOG/DEVLOG3.md#121134-a-stack-and-a-fuller-size-table-in-overview-tags-from-githubs-topics)
- **Overview's stack**: the frameworks and technologies ranked by their number of projects, the four with the most
  shown as bars, each with its count; with none, it says that no project has such a tag.
  [2026-12-01 12:11:34](DEVLOG/DEVLOG3.md#121134-a-stack-and-a-fuller-size-table-in-overview-tags-from-githubs-topics)
- **Requirement 10: search by the start of a tag**, or of a word in it, whatever the case.
  [2026-11-10 14:20:06](DEVLOG/DEVLOG1.md#142006-the-three-pages-and-the-contact-server-a-first-prototype)
- **Requirement 11: three ways to sort.** "Recently updated", the first, "Name" and "Size"; Browse opens sorted by
  Size, and lists no project under 0.5 KLOC. Replaced: opened sorted by Recently updated, every project listed.
  [2026-11-10 14:20:06](DEVLOG/DEVLOG1.md#142006-the-three-pages-and-the-contact-server-a-first-prototype)
  [2026-12-03 16:44:56](DEVLOG/DEVLOG4.md#164456-browse-sorted-by-size-without-projects-under-05-kloc-and-the-buttons-darker-at-100-to-28)
- **Requirement 12: filters by kind.** A project is kept when it has any chosen tag of each kind chosen in.
  [2026-11-10 14:20:06](DEVLOG/DEVLOG1.md#142006-the-three-pages-and-the-contact-server-a-first-prototype)
- **Requirements 9 to 13: the portfolio page laid out as the design**, with the search bar, the Sort by menu and the
  Filters button, which the design lacks, above the list in its style. Each project shows its name with GitHub's
  mark, its KLOC, description and tags, and "Last commit" with the date as day.month.year; its link opens in a new
  tab.
  [2026-11-17 19:05:30](DEVLOG/DEVLOG1.md#190530-the-contact-and-portfolio-pages-as-the-design-with-githubs-graph)
- **Requirement 14: the commit graph is GitHub's contribution graph** of the catalogue's account, as on its profile:
  a year of days by week in GitHub's five shades, with the months above and Mon, Wed and Fri beside. The server
  reads it, at most once a day (Requirement 64), from the page that GitHub's profile draws it from,
  `github.com/users/<account>/contributions`, which needs no token, and keeps the last good graph; one with no weeks
  or days is refused. The page asks the server when Overview is first opened and every 5 minutes. Replaced: 12 weeks
  of public GitHub events, fetched by the page; the graph fetched from GitHub's GraphQL API with a token; read
  at most once an hour.
  [2026-11-10 14:20:06](DEVLOG/DEVLOG1.md#142006-the-three-pages-and-the-contact-server-a-first-prototype)
  [2026-11-17 19:05:30](DEVLOG/DEVLOG1.md#190530-the-contact-and-portfolio-pages-as-the-design-with-githubs-graph)
  [2026-11-17 20:25:12](DEVLOG/DEVLOG1.md#202512-the-commit-graph-read-from-githubs-own-page-without-a-token)
  [2026-11-30 14:18:27](DEVLOG/DEVLOG3.md#141827-a-day-in-helsinki-the-commit-graph-daily-and-wcag-22-aa-tested)
- **Requirement 14: the pie names at most six languages.** With more, it names the five largest and puts the rest
  together as Other, so that the pie stays readable. Replaced: so that no two slices share a colour.
  [2026-11-17 19:05:30](DEVLOG/DEVLOG1.md#190530-the-contact-and-portfolio-pages-as-the-design-with-githubs-graph)
  [2026-11-17 20:56:39](DEVLOG/DEVLOG1.md#205639-public-repositories-only-and-githubs-language-colours)
- **Requirement 14: each language in the colour GitHub gives it**, in its slice of the pie and its square in the
  legend, and Other in the muted grey. The colours are kept in `colours` of `server/github.json`, copied from
  `github_languages.csv` of the `colour-codes` repository; a language without one is drawn in the muted grey too.
  Replaced: six colours of the page's own, in the order of the slices; a language without a colour refused.
  [2026-11-17 19:05:30](DEVLOG/DEVLOG1.md#190530-the-contact-and-portfolio-pages-as-the-design-with-githubs-graph)
  [2026-11-17 20:56:39](DEVLOG/DEVLOG1.md#205639-public-repositories-only-and-githubs-language-colours)
  [2026-11-23 19:59:12](DEVLOG/DEVLOG2.md#195912-the-catalogue-read-from-github-the-landing-page-always-dark-the-code-graph-and-the-email-picture)
- **Requirement 14: the table keeps the total and average KLOC**, not the design's six figures for the last 30
  days, for which the catalogue has no data.
  [2026-11-17 19:05:30](DEVLOG/DEVLOG1.md#190530-the-contact-and-portfolio-pages-as-the-design-with-githubs-graph)
- **The Size table has six figures**, two to a row: projects, total KLOC, languages, average KLOC per project, the
  largest project with its KLOC, and the date of the last commit, without the project's name, so that the three cards
  fit one row on a laptop.
  [2026-12-01 12:11:34](DEVLOG/DEVLOG3.md#121134-a-stack-and-a-fuller-size-table-in-overview-tags-from-githubs-topics)
- **The portfolio page's top bar** holds the logo as a link to the landing page and the title "Portfolio", as the
  contact page's does. Replaced: the header as a link, and the heading "Portfolio".
  [2026-11-10 14:20:06](DEVLOG/DEVLOG1.md#142006-the-three-pages-and-the-contact-server-a-first-prototype)
  [2026-11-17 19:05:30](DEVLOG/DEVLOG1.md#190530-the-contact-and-portfolio-pages-as-the-design-with-githubs-graph)

## Code and files

- **Links out of the website end in the icon `web/external.ico`**, drawn as a mask in the text's colour; Test 97
  allows `.ico` as data, as it allows `.svg` and `.png`. Replaced: the character "↗".
  [2026-12-04 16:00:35](DEVLOG/DEVLOG4.md#160035-an-icon-after-links-out-of-the-website)
- **TypeScript is the language of the README's badge.** Rule 5 allows TypeScript, CSS and HTML only.
  [2026-11-10 12:08:36](DEVLOG/DEVLOG1.md#120836-the-project-set-up-from-the-template)
- **No framework and no bundler.** `tsc` compiles `src/` into `web/js/`; Node.js 26 runs the server's TypeScript as
  it is.
  [2026-11-10 14:20:06](DEVLOG/DEVLOG1.md#142006-the-three-pages-and-the-contact-server-a-first-prototype)
- **TypeScript 6.0, not 7.0**, since 7.0 has no compiler API for Tests 98 and 99.
  [2026-11-10 14:20:06](DEVLOG/DEVLOG1.md#142006-the-three-pages-and-the-contact-server-a-first-prototype)
- **The server behind a proxy.** It listens on 127.0.0.1 and takes the visitor's address from the last entry of
  `X-Forwarded-For`.
  [2026-11-10 14:20:06](DEVLOG/DEVLOG1.md#142006-the-three-pages-and-the-contact-server-a-first-prototype)
- **The website runs on a Raspberry Pi**, at nordenbrink.fi, with its server, so the commit graph and the contact form
  work there.
  [2026-11-17 20:56:39](DEVLOG/DEVLOG1.md#205639-public-repositories-only-and-githubs-language-colours)
- **The design's colours on every page**, set in `web/site.css` for light mode and `web/dark.css` for dark, but
  for two changed to meet AA: the orange in
  light mode, `#a6500f`, and the blue in dark mode, `#5f7bcd`. Replaced: all of the design's colours as they
  were; the design's colours on the landing page only, in `web/landing.css`.
  [2026-11-17 17:53:32](DEVLOG/DEVLOG1.md#175332-the-landing-page-laid-out-as-the-new-design)
  [2026-11-17 18:01:50](DEVLOG/DEVLOG1.md#180150-the-landing-pages-colours-at-wcag-22-aa)
  [2026-11-17 19:05:30](DEVLOG/DEVLOG1.md#190530-the-contact-and-portfolio-pages-as-the-design-with-githubs-graph)
  [2026-11-23 19:59:12](DEVLOG/DEVLOG2.md#195912-the-catalogue-read-from-github-the-landing-page-always-dark-the-code-graph-and-the-email-picture)
- **Going live is planned in `documentation/DEPLOYMENT.md`**: on the Raspberry Pi, behind nginx and the tunnel.
  The current contact backend stays and the new contact page sends to it; the old pages stay reachable where the
  new website has no page of that address; the server refreshes the catalogue once a day, with KLOC from
  repo-kloc-counter, used as it is, and no tags but the main language; a commit on `master` goes
  live through a runner on the Pi once its tests passed. Of it, the daily catalogue is built. The contact server
  keeps port
  3000 and `/api/contact`, the new server takes 3001; repo-kloc-counter stays its own project, cloned beside this
  one on the Pi and loaded from a path in `server/.env`; archived repositories are shown; the old `/projects/` is
  left as it is. The contact server is changed to take a message without an email address, as the new page sends.
  [2026-11-20 17:41:49](DEVLOG/DEVLOG2.md#174149-a-plan-for-going-live-in-deploymentmd)
  [2026-11-20 17:52:12](DEVLOG/DEVLOG2.md#175212-server-exempt-from-rule-14-and-the-plan-with-the-contact-server-known)
  [2026-11-20 17:57:17](DEVLOG/DEVLOG2.md#175717-the-plan-changes-the-contact-server-to-take-a-message-without-an-email-address)
  [2026-11-23 19:59:12](DEVLOG/DEVLOG2.md#195912-the-catalogue-read-from-github-the-landing-page-always-dark-the-code-graph-and-the-email-picture)
  [2026-11-23 20:21:29](DEVLOG/DEVLOG2.md#202129-tags-from-the-languages-the-counter-used-as-it-is-and-rule-31-reworded)
- **Releases through Forgejo, for a 32-bit Pi.** The Pi is `armv7l`, with 921 MiB of memory and 3.1 GB free,
  and is kept so. Forgejo's 32-bit build on the Pi keeps the repository, at port 3002 of the home network and
  WireGuard only, and pushes each commit on to GitHub. Forgejo Runner, which has no 32-bit build, runs in WSL on
  the developer's PC: it tests each push, runs the server's tests again on Node.js 22.23.0, the Pi's, as Node.js 26
  has no 32-bit build, and copies `master` to the Pi with `rsync` and `ssh`; the Pi runs no `npm ci`. Forgejo's
  nightly dump is fetched to the PC. Replaced: a GitHub Actions runner on the Pi.
  [2026-12-01 14:20:10](DEVLOG/DEVLOG3.md#142010-releases-through-forgejo-on-the-32-bit-pi-tested-on-this-pc)
- **Forgejo's database is PostgreSQL.** PostgreSQL 17 on the Pi, reached at `127.0.0.1` only, shared with
  other programs on the Pi, which need it too; SQLite was the plan before.
  [2026-12-03 09:33:33](DEVLOG/DEVLOG4.md#093333-forgejo-on-postgresql-on-the-pi-installed)
- **The server's answers.** `/api/contact` answers `{}` when a message is sent, or `{ error }`; the page reads the
  HTTP status. `/api/commit-graph` answers the calendar in the names of GitHub's API, `/api/catalogue` the
  catalogue, and `/api/code-graph` the code graph's days, `{ days }`; each `{ error }` when it has nothing.
  Replaced: an answer that carries only `error`.
  [2026-11-10 14:20:06](DEVLOG/DEVLOG1.md#142006-the-three-pages-and-the-contact-server-a-first-prototype)
  [2026-11-17 19:05:30](DEVLOG/DEVLOG1.md#190530-the-contact-and-portfolio-pages-as-the-design-with-githubs-graph)
  [2026-11-17 20:25:12](DEVLOG/DEVLOG1.md#202512-the-commit-graph-read-from-githubs-own-page-without-a-token)
  [2026-11-23 19:59:12](DEVLOG/DEVLOG2.md#195912-the-catalogue-read-from-github-the-landing-page-always-dark-the-code-graph-and-the-email-picture)
  [2026-12-01 10:28:34](DEVLOG/DEVLOG3.md#102834-overview-without-scrolling-its-graphs-drawn-to-the-size-of-their-box)
- **The portfolio page waits for nothing.** The server asks GitHub for all the page shows as it starts, serves what
  it has at once, and asks again behind the answer once that is a day old for the commit graph and the catalogue,
  and an hour old for the code graph. Lines are counted behind the answers too: a project not yet counted is
  served with 0 lines, and a count cut off by a restart is done after it. The page asks for the commit graph and
  the code graph as it opens. A visitor waits only when the server has never read anything. Replaced: the hour's
  first visitor waiting for GitHub; the first visitor after a start waiting for GitHub and the counter.
  [2026-11-17 20:25:12](DEVLOG/DEVLOG1.md#202512-the-commit-graph-read-from-githubs-own-page-without-a-token)
  [2026-11-23 19:59:12](DEVLOG/DEVLOG2.md#195912-the-catalogue-read-from-github-the-landing-page-always-dark-the-code-graph-and-the-email-picture)
  [2026-11-30 14:18:27](DEVLOG/DEVLOG3.md#141827-a-day-in-helsinki-the-commit-graph-daily-and-wcag-22-aa-tested)
  [2026-11-30 23:57:37](DEVLOG/DEVLOG3.md#235737-the-portfolio-page-ready-at-once-the-kloc-kept-in-a-json-file)
- **`server/sync.ts` and `server/github.json`** are named so, as Rule 15 allows no second `catalogue.ts` or
  `settings.json`.
  [2026-11-23 19:59:12](DEVLOG/DEVLOG2.md#195912-the-catalogue-read-from-github-the-landing-page-always-dark-the-code-graph-and-the-email-picture)
- **`server/mailer.ts` is part of `server/contact.ts`**, so that `server/` holds 7 files with `github.ts`
  (Rule 14).
  [2026-11-17 19:05:30](DEVLOG/DEVLOG1.md#190530-the-contact-and-portfolio-pages-as-the-design-with-githubs-graph)
- **The page never calls GitHub.** Its Content-Security-Policy allows the website itself only.
  [2026-11-17 19:05:30](DEVLOG/DEVLOG1.md#190530-the-contact-and-portfolio-pages-as-the-design-with-githubs-graph)
- **The marks of LinkedIn and GitHub are files**, `linkedin.svg` and `github.svg` (Octicons, MIT), as the
  Content-Security-Policy blocks the design's `data:` images.
  [2026-11-17 19:05:30](DEVLOG/DEVLOG1.md#190530-the-contact-and-portfolio-pages-as-the-design-with-githubs-graph)
- **The rain's colours are written as `#rrggbb`** in `web/landing.css`: `rain.ts` reads the seven properties that
  start with `--rain` and mixes each level's colour itself. Replaced: in `web/site.css`, a set for each mode.
  [2026-11-20 11:29:48](DEVLOG/DEVLOG2.md#112948-rain-with-the-references-glyphs-colours-and-glow)
  [2026-11-23 19:59:12](DEVLOG/DEVLOG2.md#195912-the-catalogue-read-from-github-the-landing-page-always-dark-the-code-graph-and-the-email-picture)
- **The rain is drawn less often where drawing is slow**: frames are left out until drawing takes at most a quarter
  of the time, so that a device without a graphics card stays easy to use.
  [2026-11-20 11:29:48](DEVLOG/DEVLOG2.md#112948-rain-with-the-references-glyphs-colours-and-glow)
- **The reference's licence is kept in the glyph sheet**, in the `<desc>` of `web/glyphs.svg`, so that the notice
  goes wherever the glyphs go; it weighs 0.8 kB of Rule 28's 14.
  [2026-11-20 11:29:48](DEVLOG/DEVLOG2.md#112948-rain-with-the-references-glyphs-colours-and-glow)
- **The contact page's first line may break** where the font is too wide for one line, rather than make the page
  scroll (Rule 29); at `3.2vw` it is one line with Segoe UI.
  [2026-12-03 13:08:59](DEVLOG/DEVLOG4.md#130859-the-contact-pages-first-line-fits-a-phone-in-any-sans-serif-font)
- **A language's tag in Browse is its name with its language icon beside it**, the language's own logo in colour,
  from Devicon 2.16.0 (MIT) in `web/portfolio/languages.svg`; a language without an icon, and every framework and
  technology, has its name only. Replaced: the icon alone, its name hidden for screen readers and as a tooltip;
  before that, Simple Icons' marks in the tags' muted grey.
  [2026-12-03 13:41:41](DEVLOG/DEVLOG4.md#134141-browse-aligned-left-again-language-icons-as-tags-and-forgejos-commit-graph-in-overview)
  [2026-12-03 13:52:21](DEVLOG/DEVLOG4.md#135221-the-languages-own-logos-in-colour)
  [2026-12-03 14:35:10](DEVLOG/DEVLOG4.md#143510-up-to-three-languages-a-project-named-beside-their-logos-and-forgejos-own-oranges)
- **Forgejo's commit graph is in Forgejo's own oranges**, from Forgejo's theme in each mode: four of the five shades
  of its heatmap, leaving out `--color-primary-dark-2`, as the graph has GitHub's four levels, and its empty day.
  [2026-12-03 14:35:10](DEVLOG/DEVLOG4.md#143510-up-to-three-languages-a-project-named-beside-their-logos-and-forgejos-own-oranges)
- **Forgejo's commit graph is drawn from Forgejo's heatmap**, read at most once an hour with an optional token,
  added up by day in UTC over 53 weeks, each day shaded by its share of the busiest day, and drawn as GitHub's is.
  [2026-12-03 13:41:41](DEVLOG/DEVLOG4.md#134141-browse-aligned-left-again-language-icons-as-tags-and-forgejos-commit-graph-in-overview)
- **The commit graphs shrink to fit a low screen**: their rows give way from their natural height, and the squares
  shrink to the box's height; the code graph keeps at least 8rem.
  [2026-12-03 13:41:41](DEVLOG/DEVLOG4.md#134141-browse-aligned-left-again-language-icons-as-tags-and-forgejos-commit-graph-in-overview)

## Tests

- **Playwright in Chromium**, for the browser tests, at five screen sizes from a phone to a desktop.
  [2026-11-10 14:20:06](DEVLOG/DEVLOG1.md#142006-the-three-pages-and-the-contact-server-a-first-prototype)
- **Coverage through source maps.** c8 writes LCOV from Node's coverage and from Chromium's, mapped back to `src/`.
  [2026-11-10 14:20:06](DEVLOG/DEVLOG1.md#142006-the-three-pages-and-the-contact-server-a-first-prototype)
- **No test for limits that no requirement sets** (Rule 25): the size of a message and the number per address.
  [2026-11-10 14:20:06](DEVLOG/DEVLOG1.md#142006-the-three-pages-and-the-contact-server-a-first-prototype)
- **A browser test moves the clock with `fastForward`**, which fires each timer once, and not with `runFor`, which
  runs every frame of the rain and takes seconds: Tests 50, 53 and 54.
  [2026-11-20 11:29:48](DEVLOG/DEVLOG2.md#112948-rain-with-the-references-glyphs-colours-and-glow)

## Documents

- **No email address of the owner and no network address of the deployment in the tracked files**, before the
  repository is made public: `DEPLOYMENT.md` names the Pi's address `<pi-ip>` and the networks `<home-network>` and
  `<wireguard-network>`; WireGuard is still named. The address in the 2026-11-10 section of `DEVLOG1.md` was
  replaced by "[the email address]", the one time an earlier log section was rewritten, as was allowed for it.
  [2026-12-03 18:01:40](DEVLOG/DEVLOG4.md#180140-no-email-address-or-network-address-in-the-files-before-the-repository-goes-public)
- **The project is called nordenbrink.fi**, after its repository, `cnordenb/nordenbrink.fi`. The service and
  folders on the Pi keep the former name. Replaced: portfolioshowoff, after its repository then.
  [2026-11-10 12:08:36](DEVLOG/DEVLOG1.md#120836-the-project-set-up-from-the-template)
  [2026-12-03 19:00:38](DEVLOG/DEVLOG4.md#190038-the-project-called-nordenbrinkfi)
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
