# Tests

This project strives to have sensible testing. The goal is not to have 100% test coverage but to have tests which _sufficiently_ ensure the functional completeness, functional correctness, maintainability, and accessibility of portfolioshowoff. For more guidelines on software quality and accessibility, see [ISO/IEC 25010:2011](https://cdn.standards.iteh.ai/samples/35733/2ca18b477b7845a5b8cae39d6de0c098/ISO-IEC-25010-2011.pdf), [ISO/IEC 25010:2023](https://cdn.standards.iteh.ai/samples/78176/13ff8ea97048443f99318920757df124/ISO-IEC-25010-2023.pdf) and [WCAG 2.2](https://www.w3.org/TR/WCAG22/).

This document lists each test, its purpose, and in which test file it resides. This document is an effort to mitigate redundant tests and ensure test quality. It is intended as an aid in the trouble-shooting of potential false positives.

Test descriptions must remain brief and parameters (eg. Purpose) may not exceed 120 characters. Tests are ordered in order of their execution.

The test report names each test by its number here, such as "Test 15 failed": a test's number is its place in the order
the tests run. So when a test is added, removed or moved, renumber this document to match.

There may be at most 100 tests (Rule 5).

<!--
Each test has an entry of this form, after the table of contents, in the order the tests run:

## Test N

### File residence:
`path/to/test_file`, lines 24-26

### Purpose:
Verify that ... (Req. 3, 4).

### Assertion expectation:
What must hold for the test to pass.
-->

## Table of contents per category

Functional completeness & correctness tests:

- [Test 1](#test-1): search by language
- [Test 2](#test-2): search by framework
- [Test 3](#test-3): search by technology
- [Test 4](#test-4): sort by name
- [Test 5](#test-5): sort by recently updated
- [Test 6](#test-6): sort by size
- [Test 7](#test-7): filters
- [Test 8](#test-8): pie shares
- [Test 9](#test-9): KLOC stats
- [Test 10](#test-10): pie names six, or five and Other
- [Test 11](#test-11): three pages served
- [Test 12](#test-12): folder leads to page
- [Test 13](#test-13): message mailed
- [Test 14](#test-14): invalid email refused
- [Test 15](#test-15): bot not mailed
- [Test 16](#test-16): flood refused
- [Test 17](#test-17): made-up address
- [Test 18](#test-18): other visitors
- [Test 19](#test-19): handed to Resend
- [Test 20](#test-20): message without email
- [Test 21](#test-21): commit graph from GitHub
- [Test 22](#test-22): GitHub asked hourly
- [Test 23](#test-23): projects from GitHub
- [Test 24](#test-24): GitHub asked daily
- [Test 25](#test-25): lines counted after a push
- [Test 26](#test-26): projects kept over a restart
- [Test 27](#test-27): lines from the counter
- [Test 28](#test-28): code graph from GitHub
- [Test 29](#test-29): contact form
- [Test 30](#test-30): message sent
- [Test 31](#test-31): send failure
- [Test 32](#test-32): send again
- [Test 33](#test-33): message box's size
- [Test 34](#test-34): tallest message box fits
- [Test 35](#test-35): email as a picture
- [Test 36](#test-36): landing parts
- [Test 37](#test-37): logo above intro line
- [Test 38](#test-38): header text
- [Test 39](#test-39): header top left
- [Test 40](#test-40): tagline text
- [Test 41](#test-41): tagline bottom right
- [Test 42](#test-42): intro line text
- [Test 43](#test-43): intro line centred
- [Test 44](#test-44): intro above buttons
- [Test 45](#test-45): word rotates
- [Test 46](#test-46): word fades
- [Test 47](#test-47): button labels
- [Test 48](#test-48): to portfolio page
- [Test 49](#test-49): to contact page
- [Test 50](#test-50): Portfolio highlighted
- [Test 51](#test-51): 14 kB
- [Test 52](#test-52): two tabs
- [Test 53](#test-53): Browse by default
- [Test 54](#test-54): search bar text
- [Test 55](#test-55): search narrows list
- [Test 56](#test-56): Sort by menu
- [Test 57](#test-57): Filters popup
- [Test 58](#test-58): filter narrows list
- [Test 59](#test-59): list scrolls
- [Test 60](#test-60): pie chart
- [Test 61](#test-61): pie slices
- [Test 62](#test-62): language colours
- [Test 63](#test-63): KLOC table
- [Test 64](#test-64): commit graph
- [Test 65](#test-65): days by week and weekday
- [Test 66](#test-66): month names
- [Test 67](#test-67): code graph
- [Test 68](#test-68): logo leads home
- [Test 69](#test-69): no scrolling
- [Test 70](#test-70): same on every device
- [Test 71](#test-71): light and dark, landing page dark

Accessibility tests:

Maintainability tests:

- [Test 72](#test-72): settings valid
- [Test 73](#test-73): only TypeScript, CSS, HTML
- [Test 74](#test-74): no comments
- [Test 75](#test-75): functions of 60 lines

## Test 1

### File residence:
`tests/unit/browse.test.ts`, lines 24-26

### Purpose:
Verify that the search finds projects by language (Req. 10).

### Assertion expectation:
Searching "pyth" lists only crapper, the one project in Python.

## Test 2

### File residence:
`tests/unit/browse.test.ts`, lines 28-30

### Purpose:
Verify that the search finds projects by framework (Req. 10).

### Assertion expectation:
Searching "React" lists only ledgerly.

## Test 3

### File residence:
`tests/unit/browse.test.ts`, lines 32-34

### Purpose:
Verify that the search finds projects by technology (Req. 10).

### Assertion expectation:
Searching "js" lists only ledgerly, the one project that uses Node.js.

## Test 4

### File residence:
`tests/unit/browse.test.ts`, lines 36-38

### Purpose:
Verify that "Sort by" Name orders the projects from A to Z (Req. 11).

### Assertion expectation:
blokkstakker, crapper, ledgerly.

## Test 5

### File residence:
`tests/unit/browse.test.ts`, lines 40-42

### Purpose:
Verify that "Sort by" Recently updated puts the newest project first (Req. 11).

### Assertion expectation:
crapper (2026-11-01), ledgerly (2026-06-12), blokkstakker (2025-12-24).

## Test 6

### File residence:
`tests/unit/browse.test.ts`, lines 44-46

### Purpose:
Verify that "Sort by" Size puts the project with the most lines first (Req. 11).

### Assertion expectation:
ledgerly (9000 lines), crapper (4000), blokkstakker (1000).

## Test 7

### File residence:
`tests/unit/browse.test.ts`, lines 48-51

### Purpose:
Verify that filters keep projects with any chosen tag of each kind chosen (Req. 12).

### Assertion expectation:
Python or TypeScript, together with Node.js, keeps only ledgerly.

## Test 8

### File residence:
`tests/unit/overview.test.ts`, lines 18-24

### Purpose:
Verify that each language's share of the pie is its share of all lines (Req. 14).

### Assertion expectation:
TypeScript 0.5, CSS 0.25, Python 0.25, largest first and ties by name.

## Test 9

### File residence:
`tests/unit/overview.test.ts`, lines 26-28

### Purpose:
Verify that the stats are the total KLOC and the average KLOC per project (Req. 14).

### Assertion expectation:
12 KLOC in all and 4 KLOC per project, for three projects.

## Test 10

### File residence:
`tests/unit/overview.test.ts`, lines 30-38

### Purpose:
Prevent two slices of the pie sharing a colour: languages after the fifth are one slice, Other (Req. 14).

### Assertion expectation:
Six languages: each named, with its lines and share. Seven: the five largest, then Other with 300 lines, 11%.

## Test 11

### File residence:
`tests/unit/server.test.ts`, lines 78-83

### Purpose:
Verify that the server serves the three pages (Req. 1, Rule 32).

### Assertion expectation:
/, /portfolio/ and /contact/ each answer as text/html.

## Test 12

### File residence:
`tests/unit/server.test.ts`, lines 85-88

### Purpose:
Verify that a page's folder without its slash leads to its index.html (Rule 32).

### Assertion expectation:
/portfolio ends at /portfolio/.

## Test 13

### File residence:
`tests/unit/server.test.ts`, lines 90-94

### Purpose:
Verify that a filled-in message is mailed on, with its sender (Req. 8).

### Assertion expectation:
The mailer gets the name, the email address and the message.

## Test 14

### File residence:
`tests/unit/server.test.ts`, lines 96-100

### Purpose:
Prevent mailing a message with an invalid email address (Req. 8).

### Assertion expectation:
Status 400, and nothing is mailed.

## Test 15

### File residence:
`tests/unit/server.test.ts`, lines 102-106

### Purpose:
Prevent mailing a message from a bot that filled in the hidden field (Req. 8).

### Assertion expectation:
Status 200, as if sent, and nothing is mailed.

## Test 16

### File residence:
`tests/unit/server.test.ts`, lines 108-115

### Purpose:
Prevent one address from flooding the inbox (Req. 8).

### Assertion expectation:
Five messages, then a sixth 9 min 59 s later: 200 five times, then 429.

## Test 17

### File residence:
`tests/unit/server.test.ts`, lines 117-121

### Purpose:
Prevent escaping the flood limit with a made-up address in X-Forwarded-For (Req. 8).

### Assertion expectation:
Six messages, each with another address before the proxy's: the sixth answers 429.

## Test 18

### File residence:
`tests/unit/server.test.ts`, lines 123-127

### Purpose:
Verify that one address's flood does not stop other visitors' messages (Req. 8).

### Assertion expectation:
After five messages from one address behind the proxy, one from another answers 200.

## Test 19

### File residence:
`tests/unit/server.test.ts`, lines 129-139

### Purpose:
Verify that the mailer hands the message to Resend for the inbox (Req. 8).

### Assertion expectation:
Resend gets from, to, reply_to as the sender, the subject and the text.

## Test 20

### File residence:
`tests/unit/server.test.ts`, lines 141-151

### Purpose:
Verify that a message without an email address is still mailed, as the email is optional (Req. 8).

### Assertion expectation:
Resend gets from, to, the subject and the text "From: Ada Lovelace", and no reply_to.

## Test 21

### File residence:
`tests/unit/server.test.ts`, lines 153-163

### Purpose:
Verify that the server serves the commit graph of the account's page on GitHub, day by day (Req. 14).

### Assertion expectation:
From a page of 4 days in 2 rows: 2 weeks, each day's count, "No" as 0, 1,234 as 1234; level; total 1237.

## Test 22

### File residence:
`tests/unit/server.test.ts`, lines 165-176

### Purpose:
Verify that the commit graph is fetched from GitHub again once an hour, and not more often (Req. 14).

### Assertion expectation:
Three requests, at 0, 59:59 and 60:00 minutes: GitHub has been asked 1, 1 and 2 times.

## Test 23

### File residence:
`tests/unit/server.test.ts`, lines 178-190

### Purpose:
Verify that the projects are the account's public repositories on GitHub, without forks and hidden ones (Req. 13).

### Assertion expectation:
Of 4 repositories, one a fork and one hidden: 2 projects; lines from the counter, no other tags, "" for null.

## Test 24

### File residence:
`tests/unit/server.test.ts`, lines 192-203

### Purpose:
Verify that GitHub is asked for the repositories again once a day, and not more often (Req. 13).

### Assertion expectation:
Three requests, at 0, 23 and 24 hours: GitHub has been asked for the repositories 1, 1 and 2 times.

## Test 25

### File residence:
`tests/unit/server.test.ts`, lines 205-219

### Purpose:
Prevent a count of every project each day, which GitHub's limit of requests would not allow (Req. 14).

### Assertion expectation:
Two reads a day apart, one of two repositories pushed to between them: counted are both, then that one only.

## Test 26

### File residence:
`tests/unit/server.test.ts`, lines 221-229

### Purpose:
Verify that a restart keeps the projects read before, so that a release costs no requests to GitHub (Req. 13).

### Assertion expectation:
Two servers on one CATALOGUE_FILE, one after the other: the same catalogue from both, and GitHub asked once.

## Test 27

### File residence:
`tests/unit/server.test.ts`, lines 231-243

### Purpose:
Verify that a project's lines are those the counter counts, under the repository's main language (Req. 14).

### Assertion expectation:
A counter that gives 19 lines: C 19 for a repository in C, nothing for one without a main language.

## Test 28

### File residence:
`tests/unit/server.test.ts`, lines 245-252

### Purpose:
Verify that the server serves the code graph of the account's profile on GitHub, as a picture (Req. 14).

### Assertion expectation:
/api/code-graph answers the SVG that the address in the settings gave, as image/svg+xml.

## Test 29

### File residence:
`tests/browser/contact.spec.ts`, lines 14-21

### Purpose:
Verify that the contact page has the contact form (Req. 8).

### Assertion expectation:
One each of the fields "Your name (required)", "Your email (if you want a reply)", "Your message (required)"; Send.

## Test 30

### File residence:
`tests/browser/contact.spec.ts`, lines 23-31

### Purpose:
Verify that a filled-in message is sent and the sender thanked (Req. 8).

### Assertion expectation:
The JSON posted is what was typed, and the status reads "Thanks, your message has been sent."

## Test 31

### File residence:
`tests/browser/contact.spec.ts`, lines 33-38

### Purpose:
Verify that a message that cannot be sent says why (Req. 8).

### Assertion expectation:
On a 502, the status shows the reason the server gave.

## Test 32

### File residence:
`tests/browser/contact.spec.ts`, lines 40-50

### Purpose:
Verify that a refused message can be sent again with the same button (Req. 8).

### Assertion expectation:
After a 429, a second click shows "Thanks, your message has been sent."

## Test 33

### File residence:
`tests/browser/contact.spec.ts`, lines 62-67

### Purpose:
Verify that the message box can be dragged taller, and never shorter than it starts (Req. 8).

### Assertion expectation:
Dragged 40 px down, then 400 px up: 40 px taller than at the start, then as tall as at the start.

## Test 34

### File residence:
`tests/browser/contact.spec.ts`, lines 69-80

### Purpose:
Enforce that the contact page never scrolls, however tall the message box is dragged (Rule 29).

### Assertion expectation:
At five screen sizes, the box dragged 3000 px down: the page does not scroll, the send button is on the screen.

## Test 35

### File residence:
`tests/browser/contact.spec.ts`, lines 82-88

### Purpose:
Verify that the email address is shown as the email picture and written nowhere in the page (Req. 8).

### Assertion expectation:
One loaded picture named "... at ... dot ..."; nothing in the page's HTML reads as name@domain.

## Test 36

### File residence:
`tests/browser/landing.spec.ts`, lines 4-13

### Purpose:
Verify that the landing page has its parts and no more (Req. 2).

### Assertion expectation:
1 image, 1 heading, 2 paragraphs and 2 links.

## Test 37

### File residence:
`tests/browser/landing.spec.ts`, lines 15-22

### Purpose:
Verify that the logo is centred above the intro line (Req. 3).

### Assertion expectation:
The logo's centre is within 1 px of the screen's, and its bottom at or above the top of the intro line.

## Test 38

### File residence:
`tests/browser/landing.spec.ts`, lines 24-27

### Purpose:
Verify that the header reads "Carl Nordenbrink" (Req. 4).

### Assertion expectation:
The h1 has exactly that text.

## Test 39

### File residence:
`tests/browser/landing.spec.ts`, lines 29-35

### Purpose:
Verify that the header is at the top left (Req. 4).

### Assertion expectation:
Its text lies within the left half and the top quarter of the screen.

## Test 40

### File residence:
`tests/browser/landing.spec.ts`, lines 37-40

### Purpose:
Verify that the tagline reads "Software Engineer in Lahti, Finland." (Req. 5).

### Assertion expectation:
A line with exactly that text is visible.

## Test 41

### File residence:
`tests/browser/landing.spec.ts`, lines 42-48

### Purpose:
Verify that the tagline is at the bottom right (Req. 5).

### Assertion expectation:
Its text lies within the right half and the bottom quarter of the screen.

## Test 42

### File residence:
`tests/browser/landing.spec.ts`, lines 50-54

### Purpose:
Verify that the intro line starts as "Maintainable software by default." (Req. 6).

### Assertion expectation:
Exactly that text, as the screen shows it.

## Test 43

### File residence:
`tests/browser/landing.spec.ts`, lines 56-64

### Purpose:
Verify that the intro line is at the centre of the screen (Req. 6).

### Assertion expectation:
Its text is centred within 2 px, across and down.

## Test 44

### File residence:
`tests/browser/landing.spec.ts`, lines 66-71

### Purpose:
Verify that the intro line is above the two buttons (Req. 6).

### Assertion expectation:
Its bottom is at or above the top of both buttons.

## Test 45

### File residence:
`tests/browser/landing.spec.ts`, lines 73-79

### Purpose:
Verify that the intro line's word turns into the next word of the list (Req. 6).

### Assertion expectation:
After 3 s the line reads "Accessible software by default."

## Test 46

### File residence:
`tests/browser/landing.spec.ts`, lines 81-91

### Purpose:
Verify that the word turns by fading (Req. 6).

### Assertion expectation:
After 2.6 s the word's opacity is seen between 0 and 1.

## Test 47

### File residence:
`tests/browser/landing.spec.ts`, lines 93-96

### Purpose:
Verify that the buttons read "Portfolio" and "Contact" (Req. 7).

### Assertion expectation:
The two links, in that order.

## Test 48

### File residence:
`tests/browser/landing.spec.ts`, lines 98-102

### Purpose:
Verify that "Portfolio" leads to the portfolio page (Req. 7).

### Assertion expectation:
A click ends at /portfolio/.

## Test 49

### File residence:
`tests/browser/landing.spec.ts`, lines 104-108

### Purpose:
Verify that "Contact" leads to the contact page (Req. 7).

### Assertion expectation:
A click ends at /contact/.

## Test 50

### File residence:
`tests/browser/landing.spec.ts`, lines 110-115

### Purpose:
Verify that the "Portfolio" button has a colour of its own (Req. 7).

### Assertion expectation:
Its text colour differs from that of "Contact".

## Test 51

### File residence:
`tests/browser/landing.spec.ts`, lines 117-125

### Purpose:
Enforce the landing page's limit of 14 kB (Rule 28).

### Assertion expectation:
The responses of one load, each gzipped, add up to at most 14000 bytes.

## Test 52

### File residence:
`tests/browser/portfolio.spec.ts`, lines 47-50

### Purpose:
Verify that the portfolio page has the tabs Browse and Overview (Req. 9).

### Assertion expectation:
Two tabs, "Browse" and "Overview".

## Test 53

### File residence:
`tests/browser/portfolio.spec.ts`, lines 52-55

### Purpose:
Verify that the portfolio page opens on Browse (Req. 9).

### Assertion expectation:
The tab Browse has aria-selected="true".

## Test 54

### File residence:
`tests/browser/portfolio.spec.ts`, lines 57-60

### Purpose:
Verify that the search bar reads "Search by tech, eg. Python" (Req. 10).

### Assertion expectation:
Its placeholder is exactly that.

## Test 55

### File residence:
`tests/browser/portfolio.spec.ts`, lines 62-66

### Purpose:
Verify that typing in the search bar narrows the list (Req. 10).

### Assertion expectation:
"pyth" leaves only the project crapper.

## Test 56

### File residence:
`tests/browser/portfolio.spec.ts`, lines 68-71

### Purpose:
Verify that Browse has a "Sort by" menu (Req. 11).

### Assertion expectation:
The options "Recently updated", "Name" and "Size".

## Test 57

### File residence:
`tests/browser/portfolio.spec.ts`, lines 73-78

### Purpose:
Verify that "Filters" opens a popup of the possible filters (Req. 12).

### Assertion expectation:
A checkbox for each tag: CSS, Python, TypeScript, React, pytest, LCOV, Node.js.

## Test 58

### File residence:
`tests/browser/portfolio.spec.ts`, lines 80-85

### Purpose:
Verify that choosing a filter narrows the list (Req. 12).

### Assertion expectation:
Node.js leaves ledgerly and passgen.

## Test 59

### File residence:
`tests/browser/portfolio.spec.ts`, lines 87-95

### Purpose:
Verify that the list of projects scrolls (Req. 13).

### Assertion expectation:
With 40 projects the list has overflow-y auto and is taller inside than out.

## Test 60

### File residence:
`tests/browser/portfolio.spec.ts`, lines 97-101

### Purpose:
Verify that Overview has a pie chart of the languages (Req. 14).

### Assertion expectation:
An image named "Languages: TypeScript 50%, CSS 25%, Python 25%".

## Test 61

### File residence:
`tests/browser/portfolio.spec.ts`, lines 103-107

### Purpose:
Verify that each slice of the pie chart covers its language's share of the pie (Req. 14).

### Assertion expectation:
For a catalogue of TypeScript 7000 lines and CSS 3000, sampled over the pie: 70% and 30%.

## Test 62

### File residence:
`tests/browser/portfolio.spec.ts`, lines 109-119

### Purpose:
Verify that each language is drawn in the colour the catalogue gives it, in the pie and the legend (Req. 14).

### Assertion expectation:
TypeScript, CSS and Python: slices and legend squares in #3178C6, #663399 and #3572A5, in that order.

## Test 63

### File residence:
`tests/browser/portfolio.spec.ts`, lines 121-125

### Purpose:
Verify that Overview has a table of the total and average KLOC (Req. 14).

### Assertion expectation:
Rows "Total KLOC 12.0" and "Average KLOC per project 4.0".

## Test 64

### File residence:
`tests/browser/portfolio.spec.ts`, lines 127-130

### Purpose:
Verify that Overview has a commit graph, live from GitHub through the server (Req. 14).

### Assertion expectation:
From the server's answer, an image named "1,234 contributions in the last year".

## Test 65

### File residence:
`tests/browser/portfolio.spec.ts`, lines 132-137

### Purpose:
Verify that each day of the commit graph is in its week's column and weekday's row, as GitHub's (Req. 14).

### Assertion expectation:
11 days over 3 weeks: each in its column and row, filled with the legend's colour for its level.

## Test 66

### File residence:
`tests/browser/portfolio.spec.ts`, lines 139-150

### Purpose:
Verify that the commit graph names each month above its first week, but the first only with 3 weeks' room (Req. 14).

### Assertion expectation:
A year from 2025-11-16: Nov over week 0, Dec over 3 and so on, 13 names. From 2025-11-23: Dec over 2, no Nov first.

## Test 67

### File residence:
`tests/browser/portfolio.spec.ts`, lines 152-155

### Purpose:
Verify that the Overview tab has the code graph (Req. 14).

### Assertion expectation:
The picture named "Code per day: ..." has loaded, 840 px wide.

## Test 68

### File residence:
`tests/browser/site.spec.ts`, lines 22-30

### Purpose:
Verify that the logo at the top of the contact and portfolio pages leads to the landing page (Req. 8).

### Assertion expectation:
Clicking the link Home in the banner of either page opens /.

## Test 69

### File residence:
`tests/browser/site.spec.ts`, lines 38-50

### Purpose:
Enforce that the landing and contact pages never scroll (Rule 29).

### Assertion expectation:
At five screen sizes, neither page is taller or wider than the screen.

## Test 70

### File residence:
`tests/browser/site.spec.ts`, lines 52-64

### Purpose:
Enforce the same UX on every device (Rule 30).

### Assertion expectation:
At five screen sizes, every part of every page lies wholly within the screen.

## Test 71

### File residence:
`tests/browser/site.spec.ts`, lines 66-81

### Purpose:
Enforce the automatic choice of light or dark mode, on every page but the landing page, always dark (Rule 31).

### Assertion expectation:
The portfolio and contact pages' text and background colours differ between light and dark; the landing page's do not.

## Test 72

### File residence:
`tests/maintainability/catalogue.test.ts`, lines 6-8

### Purpose:
Verify that the settings can be read, so that a slip of the hand is named before it goes live (Rule 3).

### Assertion expectation:
parseSettings reads server/github.json: account, hidden, codeGraph, #rrggbb colours, frameworks, technologies.

## Test 73

### File residence:
`tests/maintainability/code.test.ts`, lines 51-53

### Purpose:
Enforce TypeScript, CSS and HTML as the only code (Rule 5).

### Assertion expectation:
No file in server/, src/, tests/ or web/ but .ts, .css, .html, .json, .svg, .png and .example.

## Test 74

### File residence:
`tests/maintainability/code.test.ts`, lines 55-62

### Purpose:
Enforce that the code has no comments (Rule 10).

### Assertion expectation:
No comment in a .ts file, no "/*" in a .css file, no "<!--" in an .html file.

## Test 75

### File residence:
`tests/maintainability/code.test.ts`, lines 64-66

### Purpose:
Enforce that no function is longer than 60 lines of code (Rule 11).

### Assertion expectation:
Every function in a .ts file has at most 60 lines that are not blank.
