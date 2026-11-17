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
- [Test 23](#test-23): contact form
- [Test 24](#test-24): message sent
- [Test 25](#test-25): send failure
- [Test 26](#test-26): send again
- [Test 27](#test-27): landing parts
- [Test 28](#test-28): logo above intro line
- [Test 29](#test-29): header text
- [Test 30](#test-30): header top left
- [Test 31](#test-31): tagline text
- [Test 32](#test-32): tagline bottom right
- [Test 33](#test-33): intro line text
- [Test 34](#test-34): intro line centred
- [Test 35](#test-35): intro above buttons
- [Test 36](#test-36): word rotates
- [Test 37](#test-37): word fades
- [Test 38](#test-38): button labels
- [Test 39](#test-39): to portfolio page
- [Test 40](#test-40): to contact page
- [Test 41](#test-41): Portfolio highlighted
- [Test 42](#test-42): 14 kB
- [Test 43](#test-43): two tabs
- [Test 44](#test-44): Browse by default
- [Test 45](#test-45): search bar text
- [Test 46](#test-46): search narrows list
- [Test 47](#test-47): Sort by menu
- [Test 48](#test-48): Filters popup
- [Test 49](#test-49): filter narrows list
- [Test 50](#test-50): list scrolls
- [Test 51](#test-51): pie chart
- [Test 52](#test-52): pie slices
- [Test 53](#test-53): language colours
- [Test 54](#test-54): KLOC table
- [Test 55](#test-55): commit graph
- [Test 56](#test-56): days by week and weekday
- [Test 57](#test-57): month names
- [Test 58](#test-58): logo leads home
- [Test 59](#test-59): no scrolling
- [Test 60](#test-60): same on every device
- [Test 61](#test-61): light and dark

Accessibility tests:

Maintainability tests:

- [Test 62](#test-62): catalogue valid
- [Test 63](#test-63): only TypeScript, CSS, HTML
- [Test 64](#test-64): no comments
- [Test 65](#test-65): functions of 60 lines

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
`tests/unit/server.test.ts`, lines 58-63

### Purpose:
Verify that the server serves the three pages (Req. 1, Rule 32).

### Assertion expectation:
/, /portfolio/ and /contact/ each answer as text/html.

## Test 12

### File residence:
`tests/unit/server.test.ts`, lines 65-68

### Purpose:
Verify that a page's folder without its slash leads to its index.html (Rule 32).

### Assertion expectation:
/portfolio ends at /portfolio/.

## Test 13

### File residence:
`tests/unit/server.test.ts`, lines 70-74

### Purpose:
Verify that a filled-in message is mailed on, with its sender (Req. 8).

### Assertion expectation:
The mailer gets the name, the email address and the message.

## Test 14

### File residence:
`tests/unit/server.test.ts`, lines 76-80

### Purpose:
Prevent mailing a message with an invalid email address (Req. 8).

### Assertion expectation:
Status 400, and nothing is mailed.

## Test 15

### File residence:
`tests/unit/server.test.ts`, lines 82-86

### Purpose:
Prevent mailing a message from a bot that filled in the hidden field (Req. 8).

### Assertion expectation:
Status 200, as if sent, and nothing is mailed.

## Test 16

### File residence:
`tests/unit/server.test.ts`, lines 88-95

### Purpose:
Prevent one address from flooding the inbox (Req. 8).

### Assertion expectation:
Five messages, then a sixth 9 min 59 s later: 200 five times, then 429.

## Test 17

### File residence:
`tests/unit/server.test.ts`, lines 97-101

### Purpose:
Prevent escaping the flood limit with a made-up address in X-Forwarded-For (Req. 8).

### Assertion expectation:
Six messages, each with another address before the proxy's: the sixth answers 429.

## Test 18

### File residence:
`tests/unit/server.test.ts`, lines 103-107

### Purpose:
Verify that one address's flood does not stop other visitors' messages (Req. 8).

### Assertion expectation:
After five messages from one address behind the proxy, one from another answers 200.

## Test 19

### File residence:
`tests/unit/server.test.ts`, lines 109-119

### Purpose:
Verify that the mailer hands the message to Resend for the inbox (Req. 8).

### Assertion expectation:
Resend gets from, to, reply_to as the sender, the subject and the text.

## Test 20

### File residence:
`tests/unit/server.test.ts`, lines 121-131

### Purpose:
Verify that a message without an email address is still mailed, as the email is optional (Req. 8).

### Assertion expectation:
Resend gets from, to, the subject and the text "From: Ada Lovelace", and no reply_to.

## Test 21

### File residence:
`tests/unit/server.test.ts`, lines 133-143

### Purpose:
Verify that the server serves the commit graph of the account's page on GitHub, day by day (Req. 14).

### Assertion expectation:
From a page of 4 days in 2 rows: 2 weeks, each day's count, "No" as 0, 1,234 as 1234; level; total 1237.

## Test 22

### File residence:
`tests/unit/server.test.ts`, lines 145-156

### Purpose:
Verify that the commit graph is fetched from GitHub again once an hour, and not more often (Req. 14).

### Assertion expectation:
Three requests, at 0, 59:59 and 60:00 minutes: GitHub has been asked 1, 1 and 2 times.

## Test 23

### File residence:
`tests/browser/contact.spec.ts`, lines 14-21

### Purpose:
Verify that the contact page has the contact form (Req. 8).

### Assertion expectation:
One each of the fields "Your name (required)", "Your email (if you want a reply)", "Your message (required)"; Send.

## Test 24

### File residence:
`tests/browser/contact.spec.ts`, lines 23-31

### Purpose:
Verify that a filled-in message is sent and the sender thanked (Req. 8).

### Assertion expectation:
The JSON posted is what was typed, and the status reads "Thanks, your message has been sent."

## Test 25

### File residence:
`tests/browser/contact.spec.ts`, lines 33-38

### Purpose:
Verify that a message that cannot be sent says why (Req. 8).

### Assertion expectation:
On a 502, the status shows the reason the server gave.

## Test 26

### File residence:
`tests/browser/contact.spec.ts`, lines 40-50

### Purpose:
Verify that a refused message can be sent again with the same button (Req. 8).

### Assertion expectation:
After a 429, a second click shows "Thanks, your message has been sent."

## Test 27

### File residence:
`tests/browser/landing.spec.ts`, lines 4-13

### Purpose:
Verify that the landing page has its parts and no more (Req. 2).

### Assertion expectation:
1 image, 1 heading, 2 paragraphs and 2 links.

## Test 28

### File residence:
`tests/browser/landing.spec.ts`, lines 15-22

### Purpose:
Verify that the logo is centred above the intro line (Req. 3).

### Assertion expectation:
The logo's centre is within 1 px of the screen's, and its bottom at or above the top of the intro line.

## Test 29

### File residence:
`tests/browser/landing.spec.ts`, lines 24-27

### Purpose:
Verify that the header reads "Carl Nordenbrink" (Req. 4).

### Assertion expectation:
The h1 has exactly that text.

## Test 30

### File residence:
`tests/browser/landing.spec.ts`, lines 29-35

### Purpose:
Verify that the header is at the top left (Req. 4).

### Assertion expectation:
Its text lies within the left half and the top quarter of the screen.

## Test 31

### File residence:
`tests/browser/landing.spec.ts`, lines 37-40

### Purpose:
Verify that the tagline reads "Software Engineer in Lahti, Finland." (Req. 5).

### Assertion expectation:
A line with exactly that text is visible.

## Test 32

### File residence:
`tests/browser/landing.spec.ts`, lines 42-48

### Purpose:
Verify that the tagline is at the bottom right (Req. 5).

### Assertion expectation:
Its text lies within the right half and the bottom quarter of the screen.

## Test 33

### File residence:
`tests/browser/landing.spec.ts`, lines 50-54

### Purpose:
Verify that the intro line starts as "Maintainable software by default." (Req. 6).

### Assertion expectation:
Exactly that text, as the screen shows it.

## Test 34

### File residence:
`tests/browser/landing.spec.ts`, lines 56-64

### Purpose:
Verify that the intro line is at the centre of the screen (Req. 6).

### Assertion expectation:
Its text is centred within 2 px, across and down.

## Test 35

### File residence:
`tests/browser/landing.spec.ts`, lines 66-71

### Purpose:
Verify that the intro line is above the two buttons (Req. 6).

### Assertion expectation:
Its bottom is at or above the top of both buttons.

## Test 36

### File residence:
`tests/browser/landing.spec.ts`, lines 73-79

### Purpose:
Verify that the intro line's word turns into the next word of the list (Req. 6).

### Assertion expectation:
After 3 s the line reads "Accessible software by default."

## Test 37

### File residence:
`tests/browser/landing.spec.ts`, lines 81-91

### Purpose:
Verify that the word turns by fading (Req. 6).

### Assertion expectation:
After 2.6 s the word's opacity is seen between 0 and 1.

## Test 38

### File residence:
`tests/browser/landing.spec.ts`, lines 93-96

### Purpose:
Verify that the buttons read "Portfolio" and "Contact" (Req. 7).

### Assertion expectation:
The two links, in that order.

## Test 39

### File residence:
`tests/browser/landing.spec.ts`, lines 98-102

### Purpose:
Verify that "Portfolio" leads to the portfolio page (Req. 7).

### Assertion expectation:
A click ends at /portfolio/.

## Test 40

### File residence:
`tests/browser/landing.spec.ts`, lines 104-108

### Purpose:
Verify that "Contact" leads to the contact page (Req. 7).

### Assertion expectation:
A click ends at /contact/.

## Test 41

### File residence:
`tests/browser/landing.spec.ts`, lines 110-115

### Purpose:
Verify that the "Portfolio" button has a colour of its own (Req. 7).

### Assertion expectation:
Its text colour differs from that of "Contact".

## Test 42

### File residence:
`tests/browser/landing.spec.ts`, lines 117-125

### Purpose:
Enforce the landing page's limit of 14 kB (Rule 28).

### Assertion expectation:
The responses of one load, each gzipped, add up to at most 14000 bytes.

## Test 43

### File residence:
`tests/browser/portfolio.spec.ts`, lines 45-48

### Purpose:
Verify that the portfolio page has the tabs Browse and Overview (Req. 9).

### Assertion expectation:
Two tabs, "Browse" and "Overview".

## Test 44

### File residence:
`tests/browser/portfolio.spec.ts`, lines 50-53

### Purpose:
Verify that the portfolio page opens on Browse (Req. 9).

### Assertion expectation:
The tab Browse has aria-selected="true".

## Test 45

### File residence:
`tests/browser/portfolio.spec.ts`, lines 55-58

### Purpose:
Verify that the search bar reads "Search by tech, eg. Python" (Req. 10).

### Assertion expectation:
Its placeholder is exactly that.

## Test 46

### File residence:
`tests/browser/portfolio.spec.ts`, lines 60-64

### Purpose:
Verify that typing in the search bar narrows the list (Req. 10).

### Assertion expectation:
"pyth" leaves only the project crapper.

## Test 47

### File residence:
`tests/browser/portfolio.spec.ts`, lines 66-69

### Purpose:
Verify that Browse has a "Sort by" menu (Req. 11).

### Assertion expectation:
The options "Recently updated", "Name" and "Size".

## Test 48

### File residence:
`tests/browser/portfolio.spec.ts`, lines 71-76

### Purpose:
Verify that "Filters" opens a popup of the possible filters (Req. 12).

### Assertion expectation:
A checkbox for each tag: CSS, Python, TypeScript, React, pytest, LCOV, Node.js.

## Test 49

### File residence:
`tests/browser/portfolio.spec.ts`, lines 78-83

### Purpose:
Verify that choosing a filter narrows the list (Req. 12).

### Assertion expectation:
Node.js leaves ledgerly and passgen.

## Test 50

### File residence:
`tests/browser/portfolio.spec.ts`, lines 85-93

### Purpose:
Verify that the list of projects scrolls (Req. 13).

### Assertion expectation:
With 40 projects the list has overflow-y auto and is taller inside than out.

## Test 51

### File residence:
`tests/browser/portfolio.spec.ts`, lines 95-99

### Purpose:
Verify that Overview has a pie chart of the languages (Req. 14).

### Assertion expectation:
An image named "Languages: TypeScript 50%, CSS 25%, Python 25%".

## Test 52

### File residence:
`tests/browser/portfolio.spec.ts`, lines 101-105

### Purpose:
Verify that each slice of the pie chart covers its language's share of the pie (Req. 14).

### Assertion expectation:
For a catalogue of TypeScript 7000 lines and CSS 3000, sampled over the pie: 70% and 30%.

## Test 53

### File residence:
`tests/browser/portfolio.spec.ts`, lines 107-117

### Purpose:
Verify that each language is drawn in the colour the catalogue gives it, in the pie and the legend (Req. 14).

### Assertion expectation:
TypeScript, CSS and Python: slices and legend squares in #3178C6, #663399 and #3572A5, in that order.

## Test 54

### File residence:
`tests/browser/portfolio.spec.ts`, lines 119-123

### Purpose:
Verify that Overview has a table of the total and average KLOC (Req. 14).

### Assertion expectation:
Rows "Total KLOC 12.0" and "Average KLOC per project 4.0".

## Test 55

### File residence:
`tests/browser/portfolio.spec.ts`, lines 125-128

### Purpose:
Verify that Overview has a commit graph, live from GitHub through the server (Req. 14).

### Assertion expectation:
From the server's answer, an image named "1,234 contributions in the last year".

## Test 56

### File residence:
`tests/browser/portfolio.spec.ts`, lines 130-135

### Purpose:
Verify that each day of the commit graph is in its week's column and weekday's row, as GitHub's (Req. 14).

### Assertion expectation:
11 days over 3 weeks: each in its column and row, filled with the legend's colour for its level.

## Test 57

### File residence:
`tests/browser/portfolio.spec.ts`, lines 137-148

### Purpose:
Verify that the commit graph names each month above its first week, but the first only with 3 weeks' room (Req. 14).

### Assertion expectation:
A year from 2025-11-16: Nov over week 0, Dec over 3 and so on, 13 names. From 2025-11-23: Dec over 2, no Nov first.

## Test 58

### File residence:
`tests/browser/site.spec.ts`, lines 20-28

### Purpose:
Verify that the logo at the top of the contact and portfolio pages leads to the landing page (Req. 8).

### Assertion expectation:
Clicking the link Home in the banner of either page opens /.

## Test 59

### File residence:
`tests/browser/site.spec.ts`, lines 36-48

### Purpose:
Enforce that the landing and contact pages never scroll (Rule 29).

### Assertion expectation:
At five screen sizes, neither page is taller or wider than the screen.

## Test 60

### File residence:
`tests/browser/site.spec.ts`, lines 50-62

### Purpose:
Enforce the same UX on every device (Rule 30).

### Assertion expectation:
At five screen sizes, every part of every page lies wholly within the screen.

## Test 61

### File residence:
`tests/browser/site.spec.ts`, lines 64-76

### Purpose:
Enforce the automatic choice of light or dark mode (Rule 31).

### Assertion expectation:
Each page's background colour differs between light and dark.

## Test 62

### File residence:
`tests/maintainability/catalogue.test.ts`, lines 7-11

### Purpose:
Verify that every project in the catalogue can be read, and every language has a colour (Req. 13, 14, Rule 3).

### Assertion expectation:
parseCatalogue reads every project of web/portfolio/projects.json, and a #rrggbb colour for each language.

## Test 63

### File residence:
`tests/maintainability/code.test.ts`, lines 51-53

### Purpose:
Enforce TypeScript, CSS and HTML as the only code (Rule 5).

### Assertion expectation:
No file in server/, src/, tests/ or web/ but .ts, .css, .html, .json, .svg and .example.

## Test 64

### File residence:
`tests/maintainability/code.test.ts`, lines 55-62

### Purpose:
Enforce that the code has no comments (Rule 10).

### Assertion expectation:
No comment in a .ts file, no "/*" in a .css file, no "<!--" in an .html file.

## Test 65

### File residence:
`tests/maintainability/code.test.ts`, lines 64-66

### Purpose:
Enforce that no function is longer than 60 lines of code (Rule 11).

### Assertion expectation:
Every function in a .ts file has at most 60 lines that are not blank.
