# Development log, part 3

- [2026-11-30](#2026-11-30)
- [2026-12-01](#2026-12-01)
- [2026-12-03](#2026-12-03)

Part 3 of the development log. It follows [part 2](DEVLOG2.md). The decisions made in the log are listed in
[DECISIONS.md](../DECISIONS.md).

## 2026-11-30

### 13:19:47: rules for the requirements, and a draft of the requirements

#### What changed

- **Why.** The template's Rules 27 to 30, on how a requirement is written, were added to the project, and the
  requirements no longer said what the website does, as the open questions 6 to 11 of 2026-11-23 at
  [20:37:32](DEVLOG2.md#203732-the-work-paused-and-where-it-stands) said. So a draft of the whole of
  `REQUIREMENTS.md` was written to the new rules, below, from `DECISIONS.md` and the log.
- **Rules.** Rules 34 to 37 added, as the template's Rules 27 to 30 word for word, since 27 to 33 were taken: a
  requirement is one thing only (34), contains the verb "will" (35), can be judged by yes or no (36), and is not a
  non-functional requirement (37).
- **The draft is not in `REQUIREMENTS.md`.** Only the chief developer may change it (Rule 2). It is kept here, under
  "Draft of REQUIREMENTS.md", for it to be taken over as it is, changed or refused.
- **Tests.** 75, as before; none was changed, as the requirements are not.
- **Checked.** Each drafted requirement was read against Rules 34 to 37, and each test of `TESTS.md` that names a
  requirement was given one in the draft. `check-rules.sh` was run. The tests were not run, as no code changed.
- **Documents.** `RULES.md`: Rules 34 to 37. `TERMINOLOGY.md`: "non-functional requirement". `DEVLOG3.md`, new, as
  the section would have taken part 2 past 1000 lines, and the first lines of `DEVLOG2.md`. `DECISIONS.md`.

#### How the rules were read

- **One thing (Rule 34)** is one property of one part: its text, its place, what it leads to or what it does. A list
  of a part's pieces, such as the landing page's parts or the menu's three ways to sort, is one thing.
- **A non-functional requirement (Rule 37)** says how well the website does something, such as its size, speed,
  look or accessibility, not what it does. Those are rules, as Rules 28 to 31 already are, or decisions.
- **The current `REQUIREMENTS.md` breaks the new rules**: Requirements 2 and 8 have no "will" (Rule 35), and 6, 7, 8,
  10 and 14 hold more than one thing each (Rule 34). It stays as it is until the draft, or another, replaces it.

#### Draft of REQUIREMENTS.md

These requirements apply to the website in current browsers on desktops, phones and tablets, in English.

The website:

1. The website will have three pages: the landing page, the portfolio page and the contact page.

The landing page:

2. The landing page will show the logo, the header, the tagline, the intro line and two buttons, and no other text
   or picture in front of its background.
3. The logo will be the monogram of nordenbrink.fi/brand/logo.svg.
4. The landing page's logo will be centred above the intro line.
5. The header will read "Carl Nordenbrink".
6. The header will be at the top left of the landing page.
7. The tagline will read "Software Engineer in Lahti, Finland."
8. The tagline will be at the bottom right of the landing page.
9. The intro line will read "[adjective] software by default.", where [adjective] is one word of a list.
10. The intro line's list will be, in this order: Maintainable, Accessible, Secure, Tested, Sustainable, Usable.
11. The intro line will be at the centre of the screen.
12. The intro line will be above the two buttons.
13. The intro line's adjective will turn into the next of the list every 2.6 seconds, and the last into the first.
14. The intro line's adjective will turn into the next by fading.
15. The intro line's adjective will not change on a device set to reduce motion.
16. The landing page's buttons will read "Portfolio" and "Contact".
17. The "Portfolio" button will lead to the portfolio page.
18. The "Contact" button will lead to the contact page.
19. The "Portfolio" button will be in orange, a colour the "Contact" button does not have.
20. The landing page's background will show the rain: green glyphs lit by light that falls down their columns.
21. The rain will never be drawn behind the landing page's text, logo or buttons.
22. The landing page will show no rain on a device set to reduce motion.

The portfolio and contact pages:

23. The portfolio page and the contact page will each have the logo at the top left, as a link to the landing page.

The contact page:

24. The contact page will have the title "Contact" at the top centre.
25. The contact page will show the email address as a picture, and nowhere as text.
26. The contact page will have a contact form with fields for a name, an email address and a message.
27. The contact form will send a message without an email address.
28. The contact form will refuse an email address that is not valid.
29. The server will mail each message of the contact form to the website's inbox, with the sender's name and email
    address.
30. The contact page will thank the sender when a message has been sent.
31. The contact page will say why when a message could not be sent.
32. The contact form will send a message that could not be sent again with the same button.
33. The contact form's message box will be draggable taller, and never shorter than it starts.
34. The server will not mail a message whose hidden field is filled in.
35. The server will mail at most 5 messages from one visitor's address in 10 minutes.
36. The contact page will have a link to LinkedIn at the bottom right.

The portfolio page:

37. The portfolio page will have the title "Portfolio" at the top centre.
38. The portfolio page will have two tabs: "Browse" and "Overview".
39. The portfolio page will open on Browse.
40. The portfolio page will have a link to the account on GitHub in its bottom bar.
41. The projects will be the account's public repositories on GitHub, without forks and those the settings hide.
42. The server will read the projects from GitHub once a day.
43. The server will keep the projects it has read over a restart.
44. A project's tag will be the main language GitHub names for its repository.
45. A project's KLOC will be the lines of code the counter counts in its repository.
46. The server will count a project's lines again only after a push to its repository.
47. Browse will have a search bar that reads "Search by tech, eg. Python" while it is empty.
48. The search bar will narrow the list to the projects with a tag that starts with what is typed, whatever the
    case.
49. Browse will have a "Sort by" menu of "Recently updated", "Name" and "Size", in that order.
50. "Recently updated" will put the project last pushed to first.
51. "Name" will order the projects from A to Z.
52. "Size" will put the project with the most lines first.
53. Browse will have a "Filters" button that opens a popup of the possible filters.
54. The filters will keep the projects that have any chosen tag of each kind chosen.
55. Browse will have a scrollable list of the projects.
56. Each project in the list will show its name, KLOC, description, tags and the date of its last commit.
57. Each project in the list will link to its repository on GitHub, in a new tab.
58. Overview will have a pie chart of the projects' languages.
59. Each language's slice of the pie chart will be its share of all the projects' lines.
60. The pie chart will have at most six slices: with more languages, the five largest and Other.
61. Each language will be drawn in its language colour in the pie chart and its legend, and Other in grey.
62. Overview will have a table of the total KLOC and the average KLOC per project.
63. Overview will have the commit graph, as GitHub shows it on the account's profile.
64. The server will read the commit graph from GitHub again once an hour.
65. Overview will have the code graph.

#### Not done

- **`REQUIREMENTS.md` is unchanged** (Rule 2), and so breaks Rules 34 and 35 until it is replaced.
- **Tests 2 and 3**, search by framework and by technology, have no requirement in the draft, as no project has
  such a tag. See Question 3.
- **Requirements of the draft without a test**: 3, 15, 20 to 22, 24, 36, 37, 40, 44, 56 and 57.
  None was written before the requirements are decided.
- **Once a draft is taken over**, the requirements' numbers change: `TESTS.md`, `TERMINOLOGY.md` and the tests'
  names must then be brought to the new numbers.
- **`check-rules.sh` does not check Rules 34 to 37.** Only Rule 35 could be checked by a script.

#### Questions

1. **The draft.** Is the draft above put into `REQUIREMENTS.md` as it is, changed, or refused? Proposal: as it is;
   the tests, `TESTS.md` and `TERMINOLOGY.md` are then brought to its numbers in the next section.
2. **Requirement 0.** It is still the template's instruction, and a line of where the requirements apply is not a
   requirement by Rules 35 and 36. Proposal: the draft's first line, unnumbered, above Requirement 1.
3. **Frameworks and technologies.** Requirement 10 now asks for search by language, framework or technology, but
   a project's only tag is its main language, so such a search finds nothing. Proposal: the draft's Requirement 48,
   search by tag; Tests 2 and 3 removed, and the code for framework and technology tags cut down to languages.
4. **When the server asks GitHub.** Drafted Requirements 42, 46 and 64 say when the server reads GitHub, partly to
   keep within GitHub's limit of requests, which is close to non-functional (Rule 37). Proposal: keep the three, as
   each says what the server does and can be judged by yes or no.
5. **What Rule 37 leaves out.** The rain's look as the reference's, and accessibility, are non-functional, so no
   requirement may ask for them, and Rule 25 allows no test of them. Proposal: a rule that the website meets
   WCAG 2.2 AA, then one test a page with axe-core, in light and dark mode; the rain's look stays a decision.
6. **A check of Rule 35.** Should `check-rules.sh` fail when a numbered line of `REQUIREMENTS.md` lacks "will"?
   Proposal: yes, a few lines that need none of the 100 tests.

### 13:51:20: every requirement tested, eight adjectives, three messages a day

#### What changed

- **Why.** `REQUIREMENTS.md` was replaced by the draft of 13:19:47, changed in five places: Requirement 10 adds
  Robust and Available to the intro line's list; 33 keeps the message box no taller than fits without scrolling; 35
  allows 3 messages a day from one visitor's IP; 47 gives the search bar a new text; and the file has no
  Requirement 0 and no heading. Every requirement was then to have at least one test.
- **Answers.** Of the questions of 13:19:47, in
  [rules for the requirements, and a draft of the requirements](#131947-rules-for-the-requirements-and-a-draft-of-the-requirements):
  the draft was taken over, with changes (1); no line of where the requirements apply was kept, and no
  Requirement 0 (2). Questions 3 to 6 are not answered; they are asked again below.
- **The intro line.** `web/index.html` has eight words, Robust and Available added after Usable.
- **The flood limit.** `createApp` in `server/app.ts` now limits each address to 3 messages in 24 hours, where it
  was 5 in 10 minutes.
- **The search bar.** Its placeholder in `web/portfolio/index.html` reads `Search by tech or skill, eg. "Python" or
  "CI/CD"`, and its `aria-label` "Search by tech or skill".
- **Tests.** 88, up from 75. New: 28 (Req. 44), 30 (24), 38 (36), 40 (3), 47 (10), 52 (15), 57 to 59 (20 to 22),
  61 (37), 64 (40), 71 (56) and 72 (57). Changed: 16 to 18 count 3 messages a day; 50, which was 45, checks that
  after 8 turns of 2.6 s the first word comes again (Req. 13), as Test 47 now checks each turn; 65, which was 54,
  the new text. Every test from 28 on was renumbered. `tests/browser/brand-logo.svg` is new: a copy of
  nordenbrink.fi/brand/logo.svg for Test 40. `fixtures.ts` has `bottomRight` and `topCentre`, which Test 45 uses too.
- **Checked.** Tests 16, 17, 47, 50 and 65 were run before the code changed, and failed for the reasons expected:
  five messages allowed, six adjectives, the old text. Each new test that passed on the old code was shown to fail
  by breaking that code on purpose: the logo's path changed, reduced motion ignored, the glow made red, the title
  and the LinkedIn link moved left, the portfolio page's title changed, the GitHub link and a project's description
  and `target` taken away, a framework added to every project. For Test 58 two guards had to be broken together:
  the rain clears the parts' boxes, and also lights no sign within them. Every breakage was undone. `npm test`: all
  88 pass. `check-rules.sh`: all pass but Rule 14 in the main folder, as before. crapper: no function of `src/` or
  `server/` at 10 or more; the highest is `setupTabs`, 8.1. dryer: only pairs of a file of `src/` and its compiled
  copy in `web/js/`, which is not in Git. mutator on `server/app.ts`: 14 of 19 mutants killed, all three on the
  changed limit among them; the 5 that survive are in `readBody` and `clientAddress`, which did not change, and no
  test was written for them (Rule 25).
- **Documents.** `REQUIREMENTS.md` was not changed here. `TESTS.md`: Tests 1 to 88, each with the requirement it
  covers by the new numbers. `MAINTAINER.md`: test numbers, the flood limit, how to add a word, the rain's tests,
  `brand-logo.svg`. `TERMINOLOGY.md`: the requirements' numbers. `DECISIONS.md`.
- **Replaced.** Six adjectives, and one every 3 seconds before that; 5 messages in 10 minutes; no test of the rain,
  from [2026-11-20 07:18:31](DEVLOG2.md#071831-rain-in-the-landing-pages-background); what was asked for tested
  under the requirement it added to.

#### How the requirements were read

- **Requirement 35, "per day"**, is any 24 hours, counted from each message, and every attempt from the address
  counts, refused ones too, as the limit counted before.
- **Requirement 3** is tested by drawing `web/logo.svg` and the copy of nordenbrink.fi/brand/logo.svg at 200 px and
  comparing their blue: they overlap by 94 %, and the test asks at least 90 %. A crude change of the path gave 85 %.
- **Requirement 20** is tested by the rain's colour: green, with nothing more than 8 below red or blue in green.
  That the light falls down the columns is not tested.
- **Requirement 33**'s upper limit is tested by Test 36, which also serves Rule 29.

#### Not done

- **The falling light of Requirement 20** has no test. See Question 4.
- **Tests 2 and 3**, search by framework and by technology, are kept under Requirement 48, though no project has
  such a tag (Requirement 44). See Question 1.
- **The search bar's new text on a phone** was not looked at: it is longer, and may be cut off at 360 px.
- **The contact server that goes live** is the current one, as `DEPLOYMENT.md` plans, with its own limit; the 3
  messages a day hold for this project's server. See Question 3.
- **Rule 14 in the main folder** is still broken by `reference.png`, `current.png` and the saved HTML page.

#### Questions

1. **Frameworks, technologies and skills.** Requirement 44 makes a project's only tag its main language, yet
   Requirement 47's search bar suggests "CI/CD", which no project can then be found by, and Tests 2 and 3 search by
   framework and technology. Either a project's tags come from its GitHub topics too, which changes Requirement 44,
   or Tests 2 and 3 and the code for those tags go. Proposal: tags from the topics as well, as "CI/CD" asks.
2. **Requirement 35's day.** Read as any 24 hours from each message, every attempt counted. Or a calendar day, or
   only messages mailed? Proposal: keep the reading.
3. **The live contact server.** `DEPLOYMENT.md` keeps the current contact server, which has its own limit, so
   Requirement 35 does not hold live until that server limits 3 a day too. Proposal: change it so in the same step
   that `DEPLOYMENT.md` already plans for it, taking a message without an email address.
4. **The rain's falling light.** Requirement 20 says the light falls down the columns; a test could check that a
   column's brightest sign moves down between two moments. Proposal: add it, after Test 57.
5. **When the server asks GitHub.** Requirements 42, 46 and 64 say when the server reads GitHub, partly to keep
   within GitHub's limit of requests, which is close to a non-functional requirement (Rule 37). Proposal: keep the
   three, as each says what the server does and can be judged by yes or no.
6. **What Rule 37 leaves out.** The rain's look as the reference's, and accessibility, are non-functional, so no
   requirement may ask for them, and Rule 25 allows no test of them. Proposal: a rule that the website meets
   WCAG 2.2 AA, then one test a page with axe-core, in light and dark mode; the rain's look stays a decision.
7. **A check of Rule 35.** Should `check-rules.sh` fail when a numbered line of `REQUIREMENTS.md` lacks "will"?
   Proposal: yes, a few lines that need none of the 100 tests.

### 14:18:27: a day in Helsinki, the commit graph daily, and WCAG 2.2 AA tested

#### What changed

- **Answers.** Of the questions of 13:51:20, in
  [every requirement tested, eight adjectives, three messages a day](#135120-every-requirement-tested-eight-adjectives-three-messages-a-day):
  frameworks, technologies and skills are left on ice (1); Requirement 35's day is the calendar day in Helsinki (2);
  the live contact server gets the same limit (3); Requirement 64 was changed to once a day, and 42 and 46 are kept
  as they are (5); a rule for WCAG 2.2 AA, with one test a page (6); `check-rules.sh` checks Rule 35 (7). Question 4
  was not understood, and is asked again below in other words.
- **The flood limit.** `createLimiter` in `server/contact.ts` counts each address's messages of the calendar day in
  `Europe/Helsinki`, every attempt counted, and refuses the fourth; at midnight in Helsinki the count starts again.
  It was any 24 hours.
- **The commit graph, once a day.** `hourly` in `server/github.ts` is now `refreshed`, which takes how long to keep
  what it read. `createApp` keeps the commit graph a day, as Requirement 64 now asks, and the code graph and the
  catalogue an hour, as before.
- **Rule 38.** `RULES.md` has Rule 38: the website must meet WCAG 2.2 level AA.
- **axe-core 4.14.1** is a development tool in `package.json`, added with
  `npm update axe-core --package-lock-only` and then `npm ci` (Rule 33). `package-lock.json` gained its entry
  only.
- **The landing page's header and tagline** lie above its middle grid, `z-index: 1` in `web/landing.css`. axe-core
  took them for covered by the grid, and could not judge their contrast. Nothing on the page moves.
- **`check-rules.sh`** has `check_requirements`: a numbered requirement, with the indented lines that continue it,
  fails unless it has the word "will" (Rule 35).
- **`DEPLOYMENT.md`**: the change to the contact server now has a second step, the limit of 3 messages a Helsinki
  day, and a `curl` to try it; the port is the third.
- **Tests.** 91, up from 88. New: 85 to 87, at the end of `tests/browser/site.spec.ts`, as `tests/browser/` already
  holds 7 files (Rule 14): each page checked by axe-core for WCAG 2.2 A and AA in light and dark mode, the
  portfolio page on both tabs, with the page's Content-Security-Policy bypassed so that axe-core can be added.
  Text whose contrast axe-core cannot judge fails the test too, but for text inside a drawn chart; the rain is
  hidden while it looks. Changed: 16, three messages at 22:00 Helsinki time, a fourth at 23:59 refused and a fifth
  at 00:01 allowed; 22, a day instead of an hour. Tests 88 to 91 were 85 to 88.
- **Checked.** Tests 16 and 22 failed before the code changed, for the reasons expected. Tests 85 to 87 were shown
  to fail on purpose: the tagline in `#222222` on the black, the portfolio page's text in `#f0f0f0`, the contact
  page's button in `#e8e8e8`; at first the landing page's breakage was not caught, which led to counting unjudged
  contrast and to the `z-index`. Every breakage was undone. `check_requirements` was tried on a sample with a
  requirement whose only "will" is in "willing" and one without: it named both, and passes on `REQUIREMENTS.md`.
  `npm test`: all 91 pass. `check-rules.sh`: all pass but Rule 14 in the main folder, as before. crapper: no
  function at 10 or more; `createLimiter` 3.0, `refreshed` 4.1. mutator on `server/contact.ts` and
  `server/github.ts`: 38 of 52 mutants killed; all 6 of `createLimiter`.
  Of `refreshed`, `loaded ?? kept` turned into `||` survives, which acts the same for every value GitHub's graphs
  can have. The other 12 that survive, and the one not reached, are in code this change did not touch; no test was
  written for them (Rule 25).
- **Documents.** `RULES.md`: Rule 38. `TESTS.md`: Tests 16 and 22, the new 85 to 87 under Accessibility, and 88 to
  91. `MAINTAINER.md`: the commit graph daily, `refreshed`, the Helsinki day, the accessibility tests, the
  header's `z-index`, the check of Rule 35, the test numbers. `DEPLOYMENT.md`. `DECISIONS.md`.
- **Replaced.** 3 messages in any 24 hours; the commit graph read once an hour; no accessibility tests, from
  [2026-11-10 14:20:06](DEVLOG1.md#142006-the-three-pages-and-the-contact-server-a-first-prototype).
- **Rules.** Rule 38 added.

#### Not done

- **Text inside the charts**, such as the months and weekdays of the commit graph, is not judged for contrast:
  axe-core cannot judge text inside a picture.
- **The contact server that goes live** still has its old limit until the change in `DEPLOYMENT.md` is made.
- **The falling light of Requirement 20** has no test. See Question 1.
- **The search bar's text on a phone**, Tests 2 and 3, and Rule 14 in the main folder are as they were.

#### Questions

1. **Does the rain have to be seen falling?** Requirement 20 asks for two things in one sentence: green glyphs,
   and light that falls down their columns. Test 57 checks only the first. If the rain stood still, or its light
   rose instead of falling, every test would still pass. A test could take two pictures of the rain a moment apart
   and check that its brightest signs have moved down. Proposal: add that test.

### 20:57:09: a project's tag shown before its lines are counted

#### What changed

- **Why.** On the portfolio page every project showed no tag and 0.0 KLOC. `server/.env` did not exist, so
  `KLOC_COUNTER` was not set and nothing was counted; and a project's tag, its main language, was kept only with
  its count, so without a count it had none, against Requirement 44. With the counter set, 12 of 13 projects
  had their language and lines; `skills` has no main language on GitHub.
- **The tag.** `tagged` in `server/sync.ts` gives a project that has no count its main language with 0 lines.
- **The pie chart.** `languageShares` in `src/portfolio/overview.ts` leaves out a language without lines; with no
  project counted, every share would have been 0 of 0.
- **`server/.env`** was made on the development machine from `server/.env.example`, with
  `KLOC_COUNTER=../repo-kloc-counter`. Git leaves it out.
- **Tests.** 91, as before. Changed: 8, a language with 0 lines has no share; 28, the tag of a project whose lines
  were not counted.
- **Checked.** Tests 8 and 28 failed before the code changed, for the reasons expected: Go with a share of 0, and
  no tag. With the fix, `/api/catalogue` without `KLOC_COUNTER` gave each project its main language. `npm test`:
  all 91 pass. crapper: `tagged` 3.0, `languageShares` 6.0. mutator: two survivors in the new code, 0 lines made 1
  for a project not counted, and `count > 0` made `count > 1`; each changes only a project or language of one
  line, and was left.
- **Documents.** `TESTS.md`: Tests 8 and 28, and the lines of 28 and 29. `MAINTAINER.md`: the lines, without the
  counter. `DECISIONS.md`.
- **Replaced.** A project without a count having no tag, from
  [2026-11-23 20:21:29](DEVLOG2.md#202129-tags-from-the-languages-the-counter-used-as-it-is-and-rule-31-reworded).

#### Not done

- The live server was not looked at; if it shows 0.0 KLOC, its `server/.env` lacks `KLOC_COUNTER`, as
  `DEPLOYMENT.md` says.
- `CATALOGUE_FILE` was left unset on the development machine, so each start counts every project again.

#### Questions

1. **Does the rain have to be seen falling?** Requirement 20 asks for two things in one sentence: green glyphs,
   and light that falls down their columns. Test 57 checks only the first. If the rain stood still, or its light
   rose instead of falling, every test would still pass. A test could take two pictures of the rain a moment apart
   and check that its brightest signs have moved down. Proposal: add that test.

### 23:37:24: the portfolio page wider, and Browse's scrollbar always shown

#### What changed

- **The width.** `.portfolio` in `web/portfolio/portfolio.css` is at most 105.5rem wide, with its padding, up from
  48rem: the width of the red rectangle in the reference, `temp/reference.png`, measured against the box's
  border there, 1072 pixels for 48rem, and so 1690 CSS pixels at the reference's zoom. It is 1688 now.
- **The scrollbar.** Browse's list, `.projects`, has a scrollbar of its own, 30px wide, a grey thumb on the
  `--surface` track, with no style for hover; `scrollbar-gutter: stable` keeps its place even when the list is
  short, and 0.75rem lies between the projects and it. Chromium on Windows had laid its scrollbar over the list,
  shown only on hover.
- **Tests.** 91, as before. No test was added: neither the width nor the scrollbar is in a requirement or a rule,
  and Rule 25 allows a test only for those.
- **Checked.** At the reference's size, 2743 by 1336 CSS pixels at 1.396 pixels each, in dark mode, with the
  projects from GitHub: the box is 1688 pixels wide; the scrollbar 30 pixels, beside the projects, the last of them
  ending 12 pixels before it. Pictures of Browse and Overview there, and at 1280 by 800, were looked at.
  `npm test`: all 91 pass, the accessibility tests among them. crapper, dryer and mutator do not read CSS, and were
  not run.
- **Documents.** `MAINTAINER.md`: the portfolio page's width and scrollbar. `DECISIONS.md`.

#### Not done

- Firefox does not read `::-webkit-scrollbar`, and shows its own scrollbar, which may lie over the list.
- The width and the scrollbar have no test, as no requirement asks for them. See Question 1.
- "Twice as wide" was read as twice Chromium's usual 15 pixels. See Question 2.

#### Questions

1. **A requirement for the width and the scrollbar?** Without one, Rule 25 allows no test of them, and a later
   change could undo them unseen. Proposal: requirements such as "Browse's list will have a scrollbar that is
   always shown and covers no part of a project", and a test for each.
2. **How wide is the scrollbar to be?** "Twice as wide" was read as twice Chromium's usual 15 pixels, so 30. The
   overlay scrollbar seen on hover before may have been narrower. Proposal: keep 30, or name the width in pixels.
3. **Does the rain have to be seen falling?** Requirement 20 asks for two things in one sentence: green glyphs,
   and light that falls down their columns. Test 57 checks only the first. If the rain stood still, or its light
   rose instead of falling, every test would still pass. A test could take two pictures of the rain a moment apart
   and check that its brightest signs have moved down. Proposal: add that test.

### 23:57:37: the portfolio page ready at once, the KLOC kept in a JSON file

#### What changed

- **Why.** The first visit to the portfolio page after the server started took about half a minute: `synced` in
  `server/sync.ts` counted every project's lines before it answered, and kept nothing over a restart unless
  `CATALOGUE_FILE` was set. Overview, besides, asked for the commit graph only once it was chosen, and loaded the
  code graph only once it was shown.
- **The catalogue file.** The server always keeps the projects and their KLOC in a JSON file:
  `server/catalogue.json`, which `.gitignore` leaves out, or the file `CATALOGUE_FILE` names, as on the Pi.
- **Counting behind the answers.** `synced` answers with what it has at once. It reads the list of repositories
  when it starts and when the list is a day old, and counts the projects not yet counted after it (`countAll`),
  saving each count to the file as it comes. A project not yet counted is served with 0 lines and its language.
  A count cut off by a restart is done after it, not a day later. Only when the server has never read anything
  does a visitor wait, for the list alone.
- **Asked at start.** `fromGitHub` in `server/app.ts` asks for the commit graph, the code graph and the catalogue
  as the server starts. The catalogue is no longer kept an hour on top of what `synced` keeps.
- **The page.** `start` in `src/portfolio/portfolio.ts` asks for the commit graph with the projects, and Overview
  draws it when chosen; the code graph's picture is no longer `loading="lazy"`.
- **Tests.** 94, up from 91. New: 30, the projects answered while their lines are still being counted; 31, GitHub
  asked as the server starts; 32, a count cut off by a restart done after it. Changed: 23, 25 and 26 wait for the
  counting to end. Tests 33 to 94 were 30 to 91.
- **Checked.** Tests 30 and 31 failed before the code changed: the answer waited for the counter until 5 seconds
  had passed, and nothing was asked at start. Test 32 failed with `started` set to `true` from the beginning; it
  was set back. With the counter, on a first start without a file, `/api/catalogue`, `/api/commit-graph` and
  `/api/code-graph` answered in 0.21 seconds, as fast as a page from `web/`, and all 12 counts were in within 40
  seconds; after a restart, the same. `npm test`: all 94 pass. crapper: `synced` was 12.1, and was split into
  `keeperOf`, `stale`, `relisted` and `countAll`; now no function at 10 or more. dryer: only pairs of a source and
  its compiled copy in `web/js/`. mutator on `server/sync.ts` and `server/app.ts`: of the survivors in new code,
  `?? ""` made `|| ""` acts the same, and `&&` made `||` in `synced` would start a second reading while one runs,
  only when the list turns a day old during it; the rest are in code not changed.
- **Documents.** `TESTS.md`: Tests 23 and 26, the new 30 to 32, and 33 to 94. `MAINTAINER.md`: the catalogue file
  in the table of files, the first chapter's third step, the projects, the lines, kept over a restart, fresh
  enough, the counter's setting, and test numbers. `DEPLOYMENT.md`: the first start on the Pi. `DECISIONS.md`: the
  catalogue file, the page waiting for nothing, and two test numbers that were wrong before this change: Rule
  30's test is 86, not 87, and the tests that need the compiler are 93 and 94, not 74 and 75. `MAINTAINER.md` had
  one such too: the test of no scrolling is 85, not 86.
- **Replaced.** The first visitor after a start waiting for GitHub and the counter, from
  [2026-11-17 20:25:12](DEVLOG1.md#202512-the-commit-graph-read-from-githubs-own-page-without-a-token); the
  catalogue kept over a restart only with `CATALOGUE_FILE`, from
  [2026-11-23 19:59:12](DEVLOG2.md#195912-the-catalogue-read-from-github-the-landing-page-always-dark-the-code-graph-and-the-email-picture).

#### Not done

- On the very first start, with no catalogue file, the first visitor waits for the list of repositories, about a
  second. The commit graph and the code graph are not kept in a file, and are asked for again at every start.
- The live server was not tried.

#### Questions

1. **A requirement for the speed?** "The portfolio page will show the projects without waiting for GitHub or the
   counter" would let Tests 30 to 32 stand on a requirement rather than as regression tests. Proposal: add it.
2. **A requirement for the width and the scrollbar?** Without one, Rule 25 allows no test of them, and a later
   change could undo them unseen. Proposal: requirements such as "Browse's list will have a scrollbar that is
   always shown and covers no part of a project", and a test for each.
3. **How wide is the scrollbar to be?** "Twice as wide" was read as twice Chromium's usual 15 pixels, so 30. The
   overlay scrollbar seen on hover before may have been narrower. Proposal: keep 30, or name the width in pixels.
4. **Does the rain have to be seen falling?** Requirement 20 asks for two things in one sentence: green glyphs,
   and light that falls down their columns. Test 60 checks only the first. If the rain stood still, or its light
   rose instead of falling, every test would still pass. A test could take two pictures of the rain a moment apart
   and check that its brightest signs have moved down. Proposal: add that test.

## 2026-12-01

### 00:53:44: Browse's scrollbar drawn by the page, in every browser

#### What changed

- **Why.** The scrollbar of
  [the portfolio page wider, and Browse's scrollbar always shown](#233724-the-portfolio-page-wider-and-browses-scrollbar-always-shown)
  was made with `::-webkit-scrollbar`, which Chromium, Edge and Safari read and Firefox does not. In Firefox, the
  browser it was looked at in, the scrollbar was unchanged: shown on hover only, over the projects, and narrow. No
  CSS sets the width of Firefox's scrollbar, nor keeps it from lying over the list.
- **The scrollbar.** The page draws it: the list, `#projects`, hides the browser's scrollbar, and beside it, in a
  new `.list-box`, stand a track 30px wide, `#scrollbar`, and its thumb, `#thumb`, 0.75rem from the projects.
  `attachScrollbar` in the new `src/portfolio/scrollbar.ts` places the thumb as the list scrolls, changes size or
  changes its projects; dragging the thumb scrolls the list, and a click on the track scrolls it by a screen. The
  wheel, touch and keys scroll the list as before. The track is hidden from screen readers, which read the list.
- **Tests.** 95, up from 94. New: 74, Browse's scrollbar is the page's own, 30 pixels wide, beside the projects,
  its thumb as tall as the share of the list in view and at the bottom when the list is; a regression test, as no
  requirement asks for the scrollbar. Tests 75 to 95
  were 74 to 94.
- **Checked.** Test 74 failed before the change: the browser's scrollbar, no track. In Playwright's Firefox 159, at
  1280 by 800 with the projects from GitHub: the browser's scrollbar 0 pixels wide, the track 30, the projects
  ending 12 pixels before it; the wheel moved the thumb; dragging the thumb to the window's lower edge scrolled the
  list to its end. A picture of it was looked at. Dragging beyond the window's edge was not checked there:
  Playwright's Firefox then gives the pointer as above the window. `npm test`: all 95 pass. crapper: no function of
  `scrollbar.ts` above 3. dryer: only pairs of a source and its compiled copy. mutator on `scrollbar.ts`: 11 of
  15 killed in `thumbPlace`; a survivor that made the thumb fill the whole track led Test 74 to check the thumb's
  height too, and Test 74 then failed with that mutation put in by hand, which was undone.
- **Documents.** `TESTS.md`: Test 74, and 75 to 95. `MAINTAINER.md`: `scrollbar.ts` in the table of files, and
  Browse's scrollbar. `TERMINOLOGY.md`: Browse's scrollbar. `DECISIONS.md`.
- **Replaced.** The scrollbar made with `::-webkit-scrollbar`, from
  [the portfolio page wider, and Browse's scrollbar always shown](#233724-the-portfolio-page-wider-and-browses-scrollbar-always-shown).

#### Not done

- Dragging the thumb and clicking the track are tried by hand above, but no test makes them: mutator finds them
  uncovered. No requirement asks for them, and Rule 25 allows no test for its own sake. Of the other survivors, two
  in `thumbPlace` guard a track too short for the thumb, and two are the options `passive` and `childList`.
- Firefox on the development machine itself was not driven: its headless picture is taken before the projects load.
- The Overview tab and the Filters popup keep the browser's scrollbar.

#### Questions

1. **The Overview tab and the Filters popup.** They scroll too, with the browser's scrollbar. Should they get the
   same scrollbar as Browse? Proposal: yes, with the same `attachScrollbar`.
2. **How wide is the scrollbar to be?** "Twice as wide" was read as twice Chromium's usual 15 pixels, so 30.
   Proposal: keep 30, or name the width in pixels.
3. **A requirement for the speed?** "The portfolio page will show the projects without waiting for GitHub or the
   counter" would let Tests 30 to 32 stand on a requirement rather than as regression tests. Proposal: add it.
4. **A requirement for the width and the scrollbar?** Without one, Rule 25 allows only regression tests of them.
   Proposal: requirements such as "Browse's list will have a scrollbar that is always shown and covers no part of
   a project", and Test 74 named after it.
5. **Does the rain have to be seen falling?** Requirement 20 asks for two things in one sentence: green glyphs,
   and light that falls down their columns. Test 60 checks only the first. If the rain stood still, or its light
   rose instead of falling, every test would still pass. A test could take two pictures of the rain a moment apart
   and check that its brightest signs have moved down. Proposal: add that test.

### 10:28:34: Overview without scrolling, its graphs drawn to the size of their box

#### What changed

- **Why.** Overview scrolled, and looked bloated: at 1920 by 1080 its content was 1415 pixels tall in a box of 924.
  Both graphs were scaled to the box's width, their text with them. The code graph's picture was 864 pixels tall,
  with text of 19 to 43 pixels beside the page's 13 to 15, its own heading under the card's caption, its own list
  of languages and two rings of languages 186 pixels across beside the pie's 72. Making the graphs one size, the
  text one size, and the box filled without scrolling was asked for; cropping the picture to its bars was proposed
  and accepted. A cropped picture, stretched to fill the box, would still grow its text, so its numbers are drawn
  instead, as the commit graph's are.
- **The code graph's days.** `githubCodeGraph` in `server/github.ts` now reads the picture's days (`codeDaysIn`):
  each bar's tip, such as "2026-11-29: +8,102 additions", gives a day's lines, and the first bar's place on the
  axis, with "Last 31 days", gives the first day. `/api/code-graph` serves `{ days }`, every day of the period,
  with its lines added and removed, as JSON instead of the picture; `parseCodeDays` in
  `src/portfolio/overview.ts` checks them. Read from the real picture: 31 days, 270,666 lines added and 75,877
  removed, as the picture itself says.
- **Drawn by the page.** `codeGraph` in `src/portfolio/charts.ts` draws a green bar up for the lines added and a
  red bar down for those removed, each half scaled to its own largest day, with the dates of every fifth day. Above
  it, as for the commit graph, a status, such as "270,666 lines added and 75,877 removed in the last 31 days", which
  names the graph for screen readers, and a key, Added and Removed. The colours are `--added` and `--removed`,
  GitHub's green and red for light and for dark mode, at 4.1 to 6.4 to 1 against the card. The picture's heading,
  list of languages and rings are left out: the Languages card shows the languages.
- **A pixel to a pixel.** `commitGraph` and `codeGraph` draw at the size of their box, `#graph` and `#code`, and
  `graphIn` in `src/portfolio/portfolio.ts` draws them again when that box changes size. The commit graph's squares
  grow with the width, from 10 to 30 pixels; the code graph fills its box.
- **One text size.** All of Overview's text is `--overview-text`, 0.875rem: captions, legend, table, status, keys
  and the graphs' labels.
- **The layout.** On screens 48rem wide or wider, Overview is a grid of three rows: Languages and Size, 2 to 1; the
  commit graph; the code graph, in the height left. Each graph's caption, status and key share one row. The pie is
  6rem across, and the legend's two columns stand beside it, not spread over the card. On a phone the legend wraps
  under the pie; there Overview scrolls, and the commit graph scrolls sideways, as before.
- **Style sheets.** Overview's styles moved from `web/portfolio/portfolio.css`, at 397 of Rule 13's 400 lines, to a
  new `web/portfolio/overview-tab.css`.
- **Tests.** 96, up from 95. New: 85, Overview fits its box without scrolling on a tablet, a laptop and a desktop; a
  regression test, as no requirement asks for it. Changed: 29, the server serves the code graph's days; 84, the
  code graph's bars, up and down, inside the graph. Tests 86 to 96 were 85 to 95.
- **Checked.** Tests 29, 84 and 85 failed before the code changed: the server answered the picture, the page drew
  no bars, and Overview scrolled on all three screens. In Chromium with the real data, Overview's content was as
  tall as its box at 1920 by 1080, 1366 by 768 and 768 by 1024; the code graph's box was 379, 122 and 428 pixels
  tall, and the commit graph's squares 30, 22 and 10 pixels. Pictures of it in light and dark mode, and on a phone,
  were looked at. Test 83 failed once, as the graph was drawn twice at the same size while the test measured it; it
  is now drawn again only when its box's size changes. `npm test`: all 96 pass. crapper: `codeDaysIn` was 10.1, and
  its checks became `axisIn`; now no new function above 3. dryer: only pairs of a source and its compiled copy.
  mutator on `server/github.ts`: of the new code, three survive: the check for a picture without an axis, which no
  test tries; `bars[0]` made `bars[1]`, the same day as every bar is on one axis; and `to - from` made `to + from`,
  which rounds to the same day in Test 29's picture. mutator on `src/portfolio/charts.ts` with Tests 77 to 85 gave
  55 survivors of 71, but did not test what it changed: a bar of 0 lines, one of them, failed Test 84 when made by
  hand. Two more made by hand passed: the zero line placed above the graph, its bars drawn outside it; and each
  square of the commit graph larger than its place. Test 84 now also checks that every bar lies inside the graph,
  and failed with that zero line; it was put back.
- **Documents.** `TESTS.md`: Tests 29, 84 and 85, and 86 to 96. `MAINTAINER.md`: Overview fits its box, the code
  graph, the colours, the table of files, the diagram, and test numbers. `TERMINOLOGY.md`: code graph.
  `DECISIONS.md`: the code graph, Overview without scrolling, the server's answers, and test numbers.
- **The log.** The section at 00:53:44 was written on 2026-12-01 under the day 2026-11-30; the day 2026-12-01 is now
  above it, and in the list of days.
- **Replaced.** The code graph shown as GitHub's picture, dark in both modes, from
  [2026-11-23 19:59:12](DEVLOG2.md#195912-the-catalogue-read-from-github-the-landing-page-always-dark-the-code-graph-and-the-email-picture).

#### Not done

- A month without a line of code would leave the picture without bars; the server would then keep the code graph it
  read last, and say "The code graph has no bars."
- If code-per-day changes how it writes a bar's tip or its axis, the server can no longer read the code graph.
- On a laptop, 1366 by 768, the code graph is 122 pixels tall.
- Firefox was not tried; only Chromium.
- No test checks the size of the commit graph's squares: no requirement asks for it, so Rule 25 allows none.
- mutator could not be used with the browser tests; only three of its changes to `charts.ts` were tried by hand.

#### Questions

1. **A requirement for Overview without scrolling?** Rule 29 forbids scrolling on the landing and contact pages
   only. "Overview will be shown without scrolling on a screen as wide as a tablet or wider" would let Test 85 stand
   on a requirement rather than as a regression test. Proposal: add it.
2. **The code graph's languages by commit.** The picture also had a ring of the languages by commit, which Overview
   does not show elsewhere; it is now left out. Proposal: leave it out, as the pie shows the languages.
3. **A requirement for the speed?** "The portfolio page will show the projects without waiting for GitHub or the
   counter" would let Tests 30 to 32 stand on a requirement rather than as regression tests. Proposal: add it.
4. **A requirement for the scrollbar?** Without one, Rule 25 allows only regression tests of Browse's scrollbar.
   Proposal: "Browse's list will have a scrollbar that is always shown and covers no part of a project", and
   Test 74 named after it.
5. **How wide is Browse's scrollbar to be?** "Twice as wide" was read as twice Chromium's usual 15 pixels, so 30.
   Proposal: keep 30, or name the width in pixels.
6. **The Filters popup.** It scrolls with the browser's scrollbar. Should it get the same scrollbar as Browse?
   Proposal: yes, with the same `attachScrollbar`.
7. **Does the rain have to be seen falling?** Requirement 20 asks for two things in one sentence: green glyphs,
   and light that falls down their columns. Test 60 checks only the first. If the rain stood still, or its light
   rose instead of falling, every test would still pass. A test could take two pictures of the rain a moment apart
   and check that its brightest signs have moved down. Proposal: add that test.

### 12:11:34: a stack and a fuller size table in Overview, tags from GitHub's topics

#### What changed

- **Why.** Overview looked empty: the Size card held two figures in a third of the row. A third card of the
  frameworks and technologies, and more figures in Size, were asked for. No project had a framework or technology
  tag, as only its main language was read, so the third card would have been empty; GitHub's topics were chosen as
  those tags. This takes up again Question 1 of 13:51:20, in
  [every requirement tested, eight adjectives, three messages a day](#135120-every-requirement-tested-eight-adjectives-three-messages-a-day),
  which had been left on ice.
- **Tags from topics.** `parseRepo` in `server/sync.ts` reads each repository's `topics`, which GitHub's list of
  repositories gives; a kept file without them reads as none. `projectOf` makes a topic a framework or technology tag
  when the settings spell it (`spelled`): `server/github.json` has `frameworks`, `"dotnet": ".NET"`, and
  `technologies`, `nodejs`, `npm`, `cmake` and `ci-cd`, spelled Node.js, npm, CMake and CI/CD. Other topics are
  left out. Today no shown repository has one of these topics, so no project has such a tag yet.
- **The stack.** A third card, Stack, ranks the frameworks and technologies by their number of projects (`stackOf` in
  `src/portfolio/overview.ts`) and shows the four with the most as bars, each with its count, for screen readers as
  "6 projects". With none, it says "No project has a framework or technology tag yet."
- **The Size table** has six figures, two to a row: projects, total KLOC, languages, average KLOC per project, the
  largest project with its KLOC (`largestOf`), and the date of the last commit (`latestOf`). Each figure's cell names
  its heading with `headers`. The last commit's project was left out, as with it the three cards did not fit one row
  on a laptop.
- **The layout.** From 64rem, Languages, Size and Stack share the first row. On a tablet, below 64rem, Languages and
  Stack share it and Size has the row under them. Where the Size card is narrow, below 48rem and between 64rem and
  80rem, its figures stand one under the other (`display: contents` on its rows), and between 64rem and 80rem the
  pie's legend has one column. In Chromium the table keeps its three rows, six row headers and six cells at both
  widths.
- **Tests.** 96, as before. Changed: 28, a project's tags are its main language and the topics the settings spell,
  where it was its main language only; 80, the table named Size reads the total and then the average KLOC, wherever
  they stand in its rows.
- **Checked.** Test 28 failed before the code changed: the topics gave no tags. Test 80 failed with the new table, and
  again with the total put in place of the average; that was undone. Test 85 failed on the first layout, which was
  wider than a laptop and a tablet; the layout was changed until it passed. Measured in Chromium with the real data,
  and again with eight topic tags added in the browser: Overview is as tall as its box at 1920 by 1080, 1366 by 768,
  1280 by 800, 1024 by 768 and 768 by 1024. The code graph's box is 379, 122 and 277 pixels tall at 1920, 1366 and 768
  wide, as before, and 116 at 1366 with the tags; at 1024 by 768 it is 76. Pictures at all five sizes, and on a
  phone, were looked at. `npm test`: all 96 pass. crapper: no new function above 6.0 (`showSize`). dryer: only pairs
  of a source and its compiled copy. mutator on `server/sync.ts`: the new lines' survivors are `??` made `||` on
  values that are never empty; a fallback in `spelled` that could never be reached was taken out, the spellings
  becoming a `Map`.
- **Documents.** `TESTS.md`: Tests 28 and 80, and the lines of Tests 29 to 32. `MAINTAINER.md`: topics in the first
  chapter, a new step 5, the settings, the projects' tags, Overview's layout and the stack, `overview.ts` in the table
  of files. `TERMINOLOGY.md`: tag, topic, settings, stack and Overview. `DECISIONS.md`: tags from topics, Overview's
  layout, the stack and the Size table.
- **Replaced.** A project's only tag is its main language, from
  [2026-11-23 20:21:29](DEVLOG2.md#202129-tags-from-the-languages-the-counter-used-as-it-is-and-rule-31-reworded).

#### Not done

- No repository has a spelled topic yet, so the stack shows its line for none until topics are added on GitHub.
- No test checks the stack, nor the Size table's new figures: no requirement asks for them, so Rule 25 allows none.
- At 1024 by 768 the code graph's box is 76 pixels tall.
- A topic not in the settings is not shown, and nothing says that it was left out.
- Firefox was not tried; only Chromium.

#### Questions

1. **Requirements for the stack and the Size figures?** Without them Rule 25 allows no test of either. Proposal:
   "Overview will rank the frameworks and technologies by the number of projects tagged with them" and "Overview's
   table will show the number of projects and languages, the largest project and the date of the last commit".
2. **Requirement 44 and the topics.** It names the main language as a project's tag; the topics now give tags too.
   Proposal: "A project's tags will be its main language and those of its GitHub topics that the settings spell".
3. **Topics the settings do not spell** are left out, so a topic added on GitHub shows only once the settings spell
   it. Showing every topic as written would need no settings, but shows words such as "config" as tags. Proposal:
   keep them left out.
4. **Four tags in the stack.** More do not fit a laptop's first row. Proposal: keep four.

### 14:20:10: releases through Forgejo on the 32-bit Pi, tested on this PC

#### What changed

- **Why.** Releases are to go through Forgejo: the repository on the Raspberry Pi, the website put live there, a
  backup on the developer's PC, and GitHub kept as a copy. The Pi turned out to be 32-bit (`uname -m`: `armv7l`),
  with 921 MiB of memory, 920 MiB of swap, 3.1 GB free and Node.js v22.23.0, and it is to stay so: no new card, no
  64-bit system. Node.js 26 has no 32-bit build (its v26.14.0 has `linux-arm64`, `x64`, `ppc64le` and `s390x` only);
  Forgejo Runner 13.2.2 has no 32-bit build; Playwright has no Chromium for 32-bit ARM. Forgejo 17.0.2 has one,
  `linux-arm-6`.
- **The release workflow.** `.forgejo/workflows/release.yml`, run by Forgejo on every push, on a runner labelled
  `pc`: the rule check, `npm ci`, Chromium, `npm test`, `npm run build`; then `tests/unit/server.test.ts` again on
  Node.js 22.23.0 with type stripping, as the Pi runs the server; then, on `master` only, `rsync` of `package.json`,
  `server/`, `src/` and `web/` to `/srv/portfolioshowoff/` on the Pi, leaving `.env` and `catalogue.json`, and
  `ssh` to restart the service and check that it answers. `pi` is a host of the runner's `~/.ssh/config`, so the
  repository names no address. `.github/workflows/checks.yml` stays, for GitHub.
- **The Pi** runs Forgejo, at port 3002 of the home network and WireGuard only, held near 200 MB with
  `GOMEMLIMIT`, and the website on its Node.js 22, held under 128 MB. It gets under 1 MB of files a release and runs
  no `npm ci`: the server needs no package. The server used 90 MB on this PC, on Node.js 26 for 64-bit, after serving
  the portfolio page and its three answers.
- **The runner** is Forgejo Runner in WSL's Ubuntu on the PC, with the label `pc:host`, started at log on by Task
  Scheduler. It runs while the PC is on, as it is when a push is made from it.
- **Backups.** Forgejo's dump each night on the Pi, the newest three kept, fetched each morning to the PC.
- **Documents.** `DEPLOYMENT.md`: the Pi as it is, the release workflow, the Pi's setup on Node.js 22, Forgejo on the
  Pi, the runner on the PC, backups, the target, and the open question on the Pi. `MAINTAINER.md`: the table of files.
  `TERMINOLOGY.md`: Forgejo, runner. `DECISIONS.md`: releases through Forgejo.
- **Replaced.** A commit on `master` put live by a GitHub Actions runner on the Pi, from
  [2026-11-20 17:41:49](DEVLOG2.md#174149-a-plan-for-going-live-in-deploymentmd).
- **Tests.** 96, as before.

#### Not done

- **Not run.** Nothing was set up on the Pi or in WSL, and the workflow has never run. Its first run shows whether
  `actions/checkout@v4` and `actions/setup-node@v4` are found through Forgejo, and whether the server's tests pass on
  Node.js 22.23.0.
- **Node.js 22 not tried here.** Fetching Node.js 22 onto this PC to run the server's tests was not allowed; the
  server was only read for APIs newer than Node.js 20, of which it uses none.
- **The rule check fails** in the workflow as long as the main folder keeps 11 files in Git (Rule 14): `current.png`,
  `reference.png` and the saved page "Carl Nordenbrink — Software Engineer.html" are three over. No release goes live
  until they leave.
- **Memory on the Pi** is estimated, not measured: the 90 MB were on 64-bit Node.js 26.
- `package.json` still says Node.js 26 or newer: it holds for development and tests, not for the Pi.

#### Questions

1. **The three files in the main folder.** `current.png`, `reference.png` and the saved page are kept in Git and
   break Rule 14, so every release would stop at the rule check. Proposal: take them out of Git, and keep them in
   `temp/`, which Git leaves out.
2. **Node.js 22 on the Pi.** The project says Node.js 26; the Pi can have 22 at most. Proposal: keep 26 for
   development, and the Pi on 22, as the workflow tests the server on it; or name both in `package.json`.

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
  [releases through Forgejo on the 32-bit Pi, tested on this PC](#142010-releases-through-forgejo-on-the-32-bit-pi-tested-on-this-pc):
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
