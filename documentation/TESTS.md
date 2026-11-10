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
- [Test 10](#test-10): commits per week
- [Test 11](#test-11): three pages served
- [Test 12](#test-12): folder leads to page
- [Test 13](#test-13): message mailed
- [Test 14](#test-14): invalid email refused
- [Test 15](#test-15): bot not mailed
- [Test 16](#test-16): flood refused
- [Test 17](#test-17): made-up address
- [Test 18](#test-18): other visitors
- [Test 19](#test-19): handed to Resend
- [Test 20](#test-20): contact keeps header
- [Test 21](#test-21): contact form
- [Test 22](#test-22): message sent
- [Test 23](#test-23): send failure
- [Test 24](#test-24): send again
- [Test 25](#test-25): landing parts
- [Test 26](#test-26): logo top left
- [Test 27](#test-27): header text
- [Test 28](#test-28): header top centre
- [Test 29](#test-29): tagline text
- [Test 30](#test-30): tagline below header
- [Test 31](#test-31): intro line text
- [Test 32](#test-32): intro line centred
- [Test 33](#test-33): intro above buttons
- [Test 34](#test-34): word rotates
- [Test 35](#test-35): word fades
- [Test 36](#test-36): button labels
- [Test 37](#test-37): to portfolio page
- [Test 38](#test-38): to contact page
- [Test 39](#test-39): Portfolio highlighted
- [Test 40](#test-40): 14 kB
- [Test 41](#test-41): two tabs
- [Test 42](#test-42): Browse by default
- [Test 43](#test-43): search bar text
- [Test 44](#test-44): search narrows list
- [Test 45](#test-45): Sort by menu
- [Test 46](#test-46): Filters popup
- [Test 47](#test-47): filter narrows list
- [Test 48](#test-48): list scrolls
- [Test 49](#test-49): pie chart
- [Test 50](#test-50): pie slices
- [Test 51](#test-51): KLOC table
- [Test 52](#test-52): commit graph
- [Test 53](#test-53): bar heights
- [Test 54](#test-54): no scrolling
- [Test 55](#test-55): same on every device
- [Test 56](#test-56): light and dark

Accessibility tests:

Maintainability tests:

- [Test 57](#test-57): catalogue valid
- [Test 58](#test-58): only TypeScript, CSS, HTML
- [Test 59](#test-59): no comments
- [Test 60](#test-60): functions of 60 lines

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
`tests/unit/overview.test.ts`, lines 21-27

### Purpose:
Verify that each language's share of the pie is its share of all lines (Req. 14).

### Assertion expectation:
TypeScript 0.5, CSS 0.25, Python 0.25, largest first and ties by name.

## Test 9

### File residence:
`tests/unit/overview.test.ts`, lines 29-31

### Purpose:
Verify that the stats are the total KLOC and the average KLOC per project (Req. 14).

### Assertion expectation:
12 KLOC in all and 4 KLOC per project, for three projects.

## Test 10

### File residence:
`tests/unit/overview.test.ts`, lines 33-46

### Purpose:
Verify that the commit graph counts each push's commits in its week (Req. 14).

### Assertion expectation:
For 2026-11-10 and 3 weeks: 1, 2 and 3 commits; a push without a count is one, older pushes left out.

## Test 11

### File residence:
`tests/unit/server.test.ts`, lines 33-38

### Purpose:
Verify that the server serves the three pages (Req. 1, Rule 32).

### Assertion expectation:
/, /portfolio/ and /contact/ each answer as text/html.

## Test 12

### File residence:
`tests/unit/server.test.ts`, lines 40-43

### Purpose:
Verify that a page's folder without its slash leads to its index.html (Rule 32).

### Assertion expectation:
/portfolio ends at /portfolio/.

## Test 13

### File residence:
`tests/unit/server.test.ts`, lines 45-49

### Purpose:
Verify that a filled-in message is mailed on, with its sender (Req. 8).

### Assertion expectation:
The mailer gets the name, the email address and the message.

## Test 14

### File residence:
`tests/unit/server.test.ts`, lines 51-55

### Purpose:
Prevent mailing a message with an invalid email address (Req. 8).

### Assertion expectation:
Status 400, and nothing is mailed.

## Test 15

### File residence:
`tests/unit/server.test.ts`, lines 57-61

### Purpose:
Prevent mailing a message from a bot that filled in the hidden field (Req. 8).

### Assertion expectation:
Status 200, as if sent, and nothing is mailed.

## Test 16

### File residence:
`tests/unit/server.test.ts`, lines 63-70

### Purpose:
Prevent one address from flooding the inbox (Req. 8).

### Assertion expectation:
Five messages, then a sixth 9 min 59 s later: 200 five times, then 429.

## Test 17

### File residence:
`tests/unit/server.test.ts`, lines 72-76

### Purpose:
Prevent escaping the flood limit with a made-up address in X-Forwarded-For (Req. 8).

### Assertion expectation:
Six messages, each with another address before the proxy's: the sixth answers 429.

## Test 18

### File residence:
`tests/unit/server.test.ts`, lines 78-82

### Purpose:
Verify that one address's flood does not stop other visitors' messages (Req. 8).

### Assertion expectation:
After five messages from one address behind the proxy, one from another answers 200.

## Test 19

### File residence:
`tests/unit/server.test.ts`, lines 84-95

### Purpose:
Verify that the mailer hands the message to Resend for the inbox (Req. 8).

### Assertion expectation:
Resend gets from, to, reply_to as the sender, the subject and the text.

## Test 20

### File residence:
`tests/browser/contact.spec.ts`, lines 14-19

### Purpose:
Verify that the contact page keeps the landing page's header and tagline (Req. 8).

### Assertion expectation:
The banner's text is the same on both pages.

## Test 21

### File residence:
`tests/browser/contact.spec.ts`, lines 21-28

### Purpose:
Verify that the contact page has the contact form (Req. 8).

### Assertion expectation:
One each of the fields Name, Email and Message, and the button "Send message".

## Test 22

### File residence:
`tests/browser/contact.spec.ts`, lines 30-38

### Purpose:
Verify that a filled-in message is sent and the sender thanked (Req. 8).

### Assertion expectation:
The JSON posted is what was typed, and the status reads "Thanks, your message has been sent."

## Test 23

### File residence:
`tests/browser/contact.spec.ts`, lines 40-45

### Purpose:
Verify that a message that cannot be sent says why (Req. 8).

### Assertion expectation:
On a 502, the status shows the reason the server gave.

## Test 24

### File residence:
`tests/browser/contact.spec.ts`, lines 47-57

### Purpose:
Verify that a refused message can be sent again with the same button (Req. 8).

### Assertion expectation:
After a 429, a second click shows "Thanks, your message has been sent."

## Test 25

### File residence:
`tests/browser/landing.spec.ts`, lines 4-13

### Purpose:
Verify that the landing page has its parts and no more (Req. 2).

### Assertion expectation:
1 image, 1 heading, 2 paragraphs and 2 links.

## Test 26

### File residence:
`tests/browser/landing.spec.ts`, lines 15-21

### Purpose:
Verify that the logo is in the top left corner (Req. 3).

### Assertion expectation:
The logo lies within the left quarter and the top quarter of the screen.

## Test 27

### File residence:
`tests/browser/landing.spec.ts`, lines 23-26

### Purpose:
Verify that the header reads "Carl Nordenbrink" (Req. 4).

### Assertion expectation:
The h1 has exactly that text.

## Test 28

### File residence:
`tests/browser/landing.spec.ts`, lines 28-36

### Purpose:
Verify that the header is at the top centre (Req. 4).

### Assertion expectation:
Its text is centred within 1 px and lies in the top quarter of the screen.

## Test 29

### File residence:
`tests/browser/landing.spec.ts`, lines 38-41

### Purpose:
Verify that the tagline reads "Software Engineer" (Req. 5).

### Assertion expectation:
A line with exactly that text is visible.

## Test 30

### File residence:
`tests/browser/landing.spec.ts`, lines 43-48

### Purpose:
Verify that the tagline is below the header (Req. 5).

### Assertion expectation:
The tagline's top is at or below the header's bottom.

## Test 31

### File residence:
`tests/browser/landing.spec.ts`, lines 50-53

### Purpose:
Verify that the intro line starts as "Maintainable software by default" (Req. 6).

### Assertion expectation:
Exactly that text.

## Test 32

### File residence:
`tests/browser/landing.spec.ts`, lines 55-63

### Purpose:
Verify that the intro line is at the centre of the screen (Req. 6).

### Assertion expectation:
Its text is centred within 2 px, across and down.

## Test 33

### File residence:
`tests/browser/landing.spec.ts`, lines 65-70

### Purpose:
Verify that the intro line is above the two buttons (Req. 6).

### Assertion expectation:
Its bottom is at or above the top of both buttons.

## Test 34

### File residence:
`tests/browser/landing.spec.ts`, lines 72-77

### Purpose:
Verify that the intro line's word turns into the next word of the list (Req. 6).

### Assertion expectation:
After 3 s the line reads "Accessible software by default".

## Test 35

### File residence:
`tests/browser/landing.spec.ts`, lines 79-89

### Purpose:
Verify that the word turns by fading (Req. 6).

### Assertion expectation:
After 3 s the word's opacity is seen between 0 and 1.

## Test 36

### File residence:
`tests/browser/landing.spec.ts`, lines 91-94

### Purpose:
Verify that the buttons read "Portfolio" and "Contact" (Req. 7).

### Assertion expectation:
The two links, in that order.

## Test 37

### File residence:
`tests/browser/landing.spec.ts`, lines 96-100

### Purpose:
Verify that "Portfolio" leads to the portfolio page (Req. 7).

### Assertion expectation:
A click ends at /portfolio/.

## Test 38

### File residence:
`tests/browser/landing.spec.ts`, lines 102-106

### Purpose:
Verify that "Contact" leads to the contact page (Req. 7).

### Assertion expectation:
A click ends at /contact/.

## Test 39

### File residence:
`tests/browser/landing.spec.ts`, lines 108-113

### Purpose:
Verify that the "Portfolio" button has a colour of its own (Req. 7).

### Assertion expectation:
Its background colour differs from that of "Contact".

## Test 40

### File residence:
`tests/browser/landing.spec.ts`, lines 115-123

### Purpose:
Enforce the landing page's limit of 14 kB (Rule 28).

### Assertion expectation:
The responses of one load, each gzipped, add up to at most 14000 bytes.

## Test 41

### File residence:
`tests/browser/portfolio.spec.ts`, lines 36-39

### Purpose:
Verify that the portfolio page has the tabs Browse and Overview (Req. 9).

### Assertion expectation:
Two tabs, "Browse" and "Overview".

## Test 42

### File residence:
`tests/browser/portfolio.spec.ts`, lines 41-44

### Purpose:
Verify that the portfolio page opens on Browse (Req. 9).

### Assertion expectation:
The tab Browse has aria-selected="true".

## Test 43

### File residence:
`tests/browser/portfolio.spec.ts`, lines 46-49

### Purpose:
Verify that the search bar reads "Search by tech, eg. Python" (Req. 10).

### Assertion expectation:
Its placeholder is exactly that.

## Test 44

### File residence:
`tests/browser/portfolio.spec.ts`, lines 51-55

### Purpose:
Verify that typing in the search bar narrows the list (Req. 10).

### Assertion expectation:
"pyth" leaves only the project crapper.

## Test 45

### File residence:
`tests/browser/portfolio.spec.ts`, lines 57-60

### Purpose:
Verify that Browse has a "Sort by" menu (Req. 11).

### Assertion expectation:
The options "Recently updated", "Name" and "Size".

## Test 46

### File residence:
`tests/browser/portfolio.spec.ts`, lines 62-67

### Purpose:
Verify that "Filters" opens a popup of the possible filters (Req. 12).

### Assertion expectation:
A checkbox for each tag: CSS, Python, TypeScript, React, pytest, LCOV, Node.js.

## Test 47

### File residence:
`tests/browser/portfolio.spec.ts`, lines 69-74

### Purpose:
Verify that choosing a filter narrows the list (Req. 12).

### Assertion expectation:
Node.js leaves ledgerly and passgen.

## Test 48

### File residence:
`tests/browser/portfolio.spec.ts`, lines 76-84

### Purpose:
Verify that the list of projects scrolls (Req. 13).

### Assertion expectation:
With 40 projects the list has overflow-y auto and is taller inside than out.

## Test 49

### File residence:
`tests/browser/portfolio.spec.ts`, lines 86-90

### Purpose:
Verify that Overview has a pie chart of the languages (Req. 14).

### Assertion expectation:
An image named "Languages: TypeScript 50%, CSS 25%, Python 25%".

## Test 50

### File residence:
`tests/browser/portfolio.spec.ts`, lines 92-96

### Purpose:
Verify that each slice of the pie chart covers its language's share of the pie (Req. 14).

### Assertion expectation:
For a catalogue of TypeScript 7000 lines and CSS 3000, sampled over the pie: 70% and 30%.

## Test 51

### File residence:
`tests/browser/portfolio.spec.ts`, lines 98-102

### Purpose:
Verify that Overview has a table of the total and average KLOC (Req. 14).

### Assertion expectation:
Rows "Total KLOC 12.0" and "Average KLOC per project 4.0".

## Test 52

### File residence:
`tests/browser/portfolio.spec.ts`, lines 104-108

### Purpose:
Verify that Overview has a commit graph, live from GitHub (Req. 14).

### Assertion expectation:
From GitHub's answer, an image named "5 commits in the last 12 weeks".

## Test 53

### File residence:
`tests/browser/portfolio.spec.ts`, lines 110-116

### Purpose:
Verify that each bar of the commit graph is in its week, as tall as its commits (Req. 14).

### Assertion expectation:
12 bars, each in its twelfth of the graph; the last two 64% and 96% of its height, for 2 and 3 commits.

## Test 54

### File residence:
`tests/browser/site.spec.ts`, lines 23-35

### Purpose:
Enforce that the landing and contact pages never scroll (Rule 29).

### Assertion expectation:
At five screen sizes, neither page is taller or wider than the screen.

## Test 55

### File residence:
`tests/browser/site.spec.ts`, lines 37-49

### Purpose:
Enforce the same UX on every device (Rule 30).

### Assertion expectation:
At five screen sizes, every part of every page lies wholly within the screen.

## Test 56

### File residence:
`tests/browser/site.spec.ts`, lines 51-63

### Purpose:
Enforce the automatic choice of light or dark mode (Rule 31).

### Assertion expectation:
Each page's background colour differs between light and dark.

## Test 57

### File residence:
`tests/maintainability/catalogue.test.ts`, lines 7-11

### Purpose:
Verify that every project in the catalogue can be read (Req. 13, Rule 3).

### Assertion expectation:
parseCatalogue reads as many projects from web/portfolio/projects.json as the file lists.

## Test 58

### File residence:
`tests/maintainability/code.test.ts`, lines 51-53

### Purpose:
Enforce TypeScript, CSS and HTML as the only code (Rule 5).

### Assertion expectation:
No file in server/, src/, tests/ or web/ but .ts, .css, .html, .json, .svg and .example.

## Test 59

### File residence:
`tests/maintainability/code.test.ts`, lines 55-62

### Purpose:
Enforce that the code has no comments (Rule 10).

### Assertion expectation:
No comment in a .ts file, no "/*" in a .css file, no "<!--" in an .html file.

## Test 60

### File residence:
`tests/maintainability/code.test.ts`, lines 64-66

### Purpose:
Enforce that no function is longer than 60 lines of code (Rule 11).

### Assertion expectation:
Every function in a .ts file has at most 60 lines that are not blank.
