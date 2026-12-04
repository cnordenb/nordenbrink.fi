# Tests

This project strives to have sensible testing. The goal is not to have 100% test coverage but to have tests which _sufficiently_ ensure the functional completeness, functional correctness, maintainability, and accessibility of nordenbrink.fi. For more guidelines on software quality and accessibility, see [ISO/IEC 25010:2011](https://cdn.standards.iteh.ai/samples/35733/2ca18b477b7845a5b8cae39d6de0c098/ISO-IEC-25010-2011.pdf), [ISO/IEC 25010:2023](https://cdn.standards.iteh.ai/samples/78176/13ff8ea97048443f99318920757df124/ISO-IEC-25010-2023.pdf) and [WCAG 2.2](https://www.w3.org/TR/WCAG22/).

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
- [Test 16](#test-16): 3 messages a Helsinki day
- [Test 17](#test-17): made-up address
- [Test 18](#test-18): other visitors
- [Test 19](#test-19): handed to Resend
- [Test 20](#test-20): message without email
- [Test 21](#test-21): commit graph from GitHub
- [Test 22](#test-22): GitHub asked daily
- [Test 23](#test-23): projects from GitHub
- [Test 24](#test-24): GitHub asked daily
- [Test 25](#test-25): lines counted after a push
- [Test 26](#test-26): projects kept over a restart
- [Test 27](#test-27): lines from the counter
- [Test 28](#test-28): tags from language and topics
- [Test 29](#test-29): code graph's days from GitHub
- [Test 30](#test-30): projects not waiting for counts
- [Test 31](#test-31): GitHub asked at start
- [Test 32](#test-32): counting resumed after restart
- [Test 33](#test-33): contact title
- [Test 34](#test-34): contact form
- [Test 35](#test-35): message sent
- [Test 36](#test-36): send failure
- [Test 37](#test-37): send again
- [Test 38](#test-38): message box's size
- [Test 39](#test-39): tallest message box fits
- [Test 40](#test-40): email as a picture
- [Test 41](#test-41): LinkedIn bottom right
- [Test 42](#test-42): landing parts
- [Test 43](#test-43): logo is the monogram
- [Test 44](#test-44): logo above intro line
- [Test 45](#test-45): header text
- [Test 46](#test-46): header top left
- [Test 47](#test-47): tagline text
- [Test 48](#test-48): tagline bottom right
- [Test 49](#test-49): intro line text
- [Test 50](#test-50): adjectives in order
- [Test 51](#test-51): intro line centred
- [Test 52](#test-52): intro above buttons
- [Test 53](#test-53): word rotates
- [Test 54](#test-54): word fades
- [Test 55](#test-55): word stays, reduced motion
- [Test 56](#test-56): button labels
- [Test 57](#test-57): to portfolio page
- [Test 58](#test-58): to contact page
- [Test 59](#test-59): Portfolio highlighted
- [Test 60](#test-60): rain in green
- [Test 61](#test-61): rain not behind text
- [Test 62](#test-62): no rain, reduced motion
- [Test 63](#test-63): the word turns when no fade runs
- [Test 64](#test-64): 14 kB
- [Test 65](#test-65): portfolio title
- [Test 66](#test-66): two tabs
- [Test 67](#test-67): Browse by default
- [Test 68](#test-68): GitHub link in bottom bar
- [Test 69](#test-69): search bar text
- [Test 70](#test-70): search narrows list
- [Test 71](#test-71): Sort by menu
- [Test 72](#test-72): Filters popup
- [Test 73](#test-73): filter narrows list
- [Test 74](#test-74): list scrolls
- [Test 75](#test-75): Browse's own scrollbar
- [Test 76](#test-76): project's parts
- [Test 77](#test-77): repository link
- [Test 78](#test-78): pie chart
- [Test 79](#test-79): pie slices
- [Test 80](#test-80): language colours
- [Test 81](#test-81): KLOC table
- [Test 82](#test-82): commit graph
- [Test 83](#test-83): days by week and weekday
- [Test 84](#test-84): month names
- [Test 85](#test-85): code graph
- [Test 86](#test-86): Overview without scrolling
- [Test 87](#test-87): projects aligned left
- [Test 88](#test-88): the filters' checkboxes small, at the left
- [Test 89](#test-89): logo leads home
- [Test 90](#test-90): no scrolling
- [Test 91](#test-91): same on every device
- [Test 92](#test-92): light and dark, landing page dark

Accessibility tests:

- [Test 93](#test-93): landing page AA
- [Test 94](#test-94): portfolio page AA
- [Test 95](#test-95): contact page AA

Maintainability tests:

- [Test 96](#test-96): settings valid
- [Test 97](#test-97): only TypeScript, CSS, HTML
- [Test 98](#test-98): no comments
- [Test 99](#test-99): functions of 60 lines

## Test 1

### File residence:
`tests/unit/browse.test.ts`, lines 24-26

### Purpose:
Verify that the search finds projects by language (Req. 48).

### Assertion expectation:
Searching "pyth" lists only crapper, the one project in Python.

## Test 2

### File residence:
`tests/unit/browse.test.ts`, lines 28-30

### Purpose:
Verify that the search finds projects by framework (Req. 48).

### Assertion expectation:
Searching "React" lists only ledgerly.

## Test 3

### File residence:
`tests/unit/browse.test.ts`, lines 32-34

### Purpose:
Verify that the search finds projects by technology (Req. 48).

### Assertion expectation:
Searching "js" lists only ledgerly, the one project that uses Node.js.

## Test 4

### File residence:
`tests/unit/browse.test.ts`, lines 36-38

### Purpose:
Verify that "Sort by" Name orders the projects from A to Z (Req. 51).

### Assertion expectation:
blokkstakker, crapper, ledgerly.

## Test 5

### File residence:
`tests/unit/browse.test.ts`, lines 40-42

### Purpose:
Verify that "Sort by" Recently updated puts the newest project first (Req. 50).

### Assertion expectation:
crapper (2026-11-01), ledgerly (2026-06-12), blokkstakker (2025-12-24).

## Test 6

### File residence:
`tests/unit/browse.test.ts`, lines 44-46

### Purpose:
Verify that "Sort by" Size puts the project with the most lines first (Req. 52).

### Assertion expectation:
ledgerly (9000 lines), crapper (4000), blokkstakker (1000).

## Test 7

### File residence:
`tests/unit/browse.test.ts`, lines 48-51

### Purpose:
Verify that filters keep projects with any chosen tag of each kind chosen (Req. 54).

### Assertion expectation:
Python or TypeScript, together with Node.js, keeps only ledgerly.

## Test 8

### File residence:
`tests/unit/overview.test.ts`, lines 18-24

### Purpose:
Verify that each language's share of the pie is its share of all lines, and a language without lines has none (Req. 59).

### Assertion expectation:
TypeScript 0.5, CSS 0.25, Python 0.25, largest first and ties by name; Go, with 0 lines, has no share.

## Test 9

### File residence:
`tests/unit/overview.test.ts`, lines 26-28

### Purpose:
Verify that the stats are the total KLOC and the average KLOC per project (Req. 62).

### Assertion expectation:
12 KLOC in all and 4 KLOC per project, for three projects.

## Test 10

### File residence:
`tests/unit/overview.test.ts`, lines 30-38

### Purpose:
Prevent two slices of the pie sharing a colour: languages after the fifth are one slice, Other (Req. 60).

### Assertion expectation:
Six languages: each named, with its lines and share. Seven: the five largest, then Other with 300 lines, 11%.

## Test 11

### File residence:
`tests/unit/server.test.ts`, lines 88-93

### Purpose:
Verify that the server serves the three pages (Req. 1, Rule 32).

### Assertion expectation:
/, /portfolio/ and /contact/ each answer as text/html.

## Test 12

### File residence:
`tests/unit/server.test.ts`, lines 95-98

### Purpose:
Verify that a page's folder without its slash leads to its index.html (Rule 32).

### Assertion expectation:
/portfolio ends at /portfolio/.

## Test 13

### File residence:
`tests/unit/server.test.ts`, lines 100-104

### Purpose:
Verify that a filled-in message is mailed on, with its sender (Req. 29).

### Assertion expectation:
The mailer gets the name, the email address and the message.

## Test 14

### File residence:
`tests/unit/server.test.ts`, lines 106-110

### Purpose:
Prevent mailing a message with an invalid email address (Req. 28).

### Assertion expectation:
Status 400, and nothing is mailed.

## Test 15

### File residence:
`tests/unit/server.test.ts`, lines 112-116

### Purpose:
Prevent mailing a message from a bot that filled in the hidden field (Req. 34).

### Assertion expectation:
Status 200, as if sent, and nothing is mailed.

## Test 16

### File residence:
`tests/unit/server.test.ts`, lines 118-127

### Purpose:
Prevent one address from sending more than 3 messages a day, the day as in Helsinki (Req. 35).

### Assertion expectation:
Three at 22:00 Helsinki time, a fourth at 23:59, a fifth at 00:01: 200 three times, 429, then 200.

## Test 17

### File residence:
`tests/unit/server.test.ts`, lines 129-133

### Purpose:
Prevent escaping the flood limit with a made-up address in X-Forwarded-For (Req. 35).

### Assertion expectation:
Four messages, each with another address before the proxy's: the fourth answers 429.

## Test 18

### File residence:
`tests/unit/server.test.ts`, lines 135-139

### Purpose:
Verify that one address's flood does not stop other visitors' messages (Req. 35).

### Assertion expectation:
After three messages from one address behind the proxy, one from another answers 200.

## Test 19

### File residence:
`tests/unit/server.test.ts`, lines 141-151

### Purpose:
Verify that the mailer hands the message to Resend for the inbox (Req. 29).

### Assertion expectation:
Resend gets from, to, reply_to as the sender, the subject and the text.

## Test 20

### File residence:
`tests/unit/server.test.ts`, lines 153-163

### Purpose:
Verify that a message without an email address is still mailed, as the email is optional (Req. 27).

### Assertion expectation:
Resend gets from, to, the subject and the text "From: Ada Lovelace", and no reply_to.

## Test 21

### File residence:
`tests/unit/server.test.ts`, lines 165-175

### Purpose:
Verify that the server serves the commit graph of the account's page on GitHub, day by day (Req. 63).

### Assertion expectation:
From a page of 4 days in 2 rows: 2 weeks, each day's count, "No" as 0, 1,234 as 1234; level; total 1237.

## Test 22

### File residence:
`tests/unit/server.test.ts`, lines 177-188

### Purpose:
Verify that the commit graph is fetched from GitHub again once a day, and not more often (Req. 64).

### Assertion expectation:
Three requests, at 0, 23:59:59 and 24:00:00 hours: GitHub has been asked 1, 1 and 2 times.

## Test 23

### File residence:
`tests/unit/server.test.ts`, lines 190-204

### Purpose:
Verify that the projects are the account's public repositories on GitHub, without forks and hidden ones (Req. 41).

### Assertion expectation:
Of 4 repositories, one a fork and one hidden: 2 projects; lines from the counter once counted, "" for null.

## Test 24

### File residence:
`tests/unit/server.test.ts`, lines 206-217

### Purpose:
Verify that GitHub is asked for the repositories again once a day, and not more often (Req. 42).

### Assertion expectation:
Three requests, at 0, 23 and 24 hours: GitHub has been asked for the repositories 1, 1 and 2 times.

## Test 25

### File residence:
`tests/unit/server.test.ts`, lines 219-234

### Purpose:
Prevent a count of every project each day, which GitHub's limit of requests would not allow (Req. 46).

### Assertion expectation:
Two reads a day apart, one of two repositories pushed to between them: counted are both, then that one only.

## Test 26

### File residence:
`tests/unit/server.test.ts`, lines 236-244

### Purpose:
Verify that a restart keeps the projects read before, so that a release costs no requests to GitHub (Req. 43).

### Assertion expectation:
Two servers on one catalogue file, the second after the first has counted: the same catalogue, GitHub asked once.

## Test 27

### File residence:
`tests/unit/server.test.ts`, lines 246-260

### Purpose:
Verify that a project's lines are those the counter counts, under the repository's main language (Req. 45).

### Assertion expectation:
A counter that gives 19 lines: C 19 for a repository in C, nothing for one without a main language.

## Test 28

### File residence:
`tests/unit/server.test.ts`, lines 262-270

### Purpose:
Verify that a project's tags are its main language and the topics the settings spell (Req. 44, 47).

### Assertion expectation:
Python, topics game, docker, react; settings react: React, docker: Docker: tags Python, React, Docker.

## Test 29

### File residence:
`tests/unit/server.test.ts`, lines 272-286

### Purpose:
Verify that the server serves the lines added and removed on each day of the code graph (Req. 65).

### Assertion expectation:
Each of the picture's 3 days, from its bars' places and tips: none, +8102 and -4019, +150; as JSON.

## Test 30

### File residence:
`tests/unit/server.test.ts`, lines 288-295

### Purpose:
Prevent the projects waiting for the counter, which made the portfolio page load for half a minute (regression).

### Assertion expectation:
With a count that never ends, /api/catalogue answers within 5 seconds, the project's language with 0 lines.

## Test 31

### File residence:
`tests/unit/server.test.ts`, lines 297-302

### Purpose:
Prevent the first visitor waiting for GitHub: the server asks for all it shows as it starts (regression).

### Assertion expectation:
With no request made, the commit graph, the code graph and the projects have each been asked for.

## Test 32

### File residence:
`tests/unit/server.test.ts`, lines 304-311

### Purpose:
Verify that lines a restart left uncounted are counted after it, not a day later (Req. 45).

### Assertion expectation:
A kept project with no count, read less than a day ago: its lines become C 1038 without a new read.

## Test 33

### File residence:
`tests/browser/contact.spec.ts`, lines 14-18

### Purpose:
Verify that the contact page has the title "Contact" at the top centre (Req. 24).

### Assertion expectation:
The heading "Contact" is centred within 2 px and ends in the top quarter of the screen.

## Test 34

### File residence:
`tests/browser/contact.spec.ts`, lines 20-27

### Purpose:
Verify that the contact page has the contact form (Req. 26).

### Assertion expectation:
One each of the fields "Your name (required)", "Your email (if you want a reply)", "Your message (required)"; Send.

## Test 35

### File residence:
`tests/browser/contact.spec.ts`, lines 29-37

### Purpose:
Verify that a filled-in message is sent and the sender thanked (Req. 30).

### Assertion expectation:
The JSON posted is what was typed, and the status reads "Thanks, your message has been sent."

## Test 36

### File residence:
`tests/browser/contact.spec.ts`, lines 39-44

### Purpose:
Verify that a message that cannot be sent says why (Req. 31).

### Assertion expectation:
On a 502, the status shows the reason the server gave.

## Test 37

### File residence:
`tests/browser/contact.spec.ts`, lines 46-56

### Purpose:
Verify that a refused message can be sent again with the same button (Req. 32).

### Assertion expectation:
After a 429, a second click shows "Thanks, your message has been sent."

## Test 38

### File residence:
`tests/browser/contact.spec.ts`, lines 68-73

### Purpose:
Verify that the message box can be dragged taller, and never shorter than it starts (Req. 33).

### Assertion expectation:
Dragged 40 px down, then 400 px up: 40 px taller than at the start, then as tall as at the start.

## Test 39

### File residence:
`tests/browser/contact.spec.ts`, lines 75-86

### Purpose:
Enforce that the contact page never scrolls, however tall the message box is dragged (Req. 33, Rule 29).

### Assertion expectation:
At five screen sizes, the box dragged 3000 px down: the page does not scroll, the send button is on the screen.

## Test 40

### File residence:
`tests/browser/contact.spec.ts`, lines 88-94

### Purpose:
Verify that the email address is shown as the email picture and written nowhere in the page (Req. 25).

### Assertion expectation:
One loaded picture named "... at ... dot ..."; nothing in the page's HTML reads as name@domain.

## Test 41

### File residence:
`tests/browser/contact.spec.ts`, lines 96-100

### Purpose:
Verify that the contact page links to LinkedIn at the bottom right (Req. 36).

### Assertion expectation:
The link to linkedin.com/in/ starts in the right half and the bottom quarter of the screen.

## Test 42

### File residence:
`tests/browser/landing.spec.ts`, lines 67-76

### Purpose:
Verify that the landing page has its parts and no more (Req. 2).

### Assertion expectation:
1 image, 1 heading, 2 paragraphs and 2 links.

## Test 43

### File residence:
`tests/browser/landing.spec.ts`, lines 78-83

### Purpose:
Verify that the logo is the monogram of nordenbrink.fi/brand/logo.svg (Req. 3).

### Assertion expectation:
Drawn at 200 px, the blue of web/logo.svg and of brand-logo.svg overlap by at least 90 %.

## Test 44

### File residence:
`tests/browser/landing.spec.ts`, lines 85-92

### Purpose:
Verify that the logo is centred above the intro line (Req. 4).

### Assertion expectation:
The logo's centre is within 1 px of the screen's, and its bottom at or above the top of the intro line.

## Test 45

### File residence:
`tests/browser/landing.spec.ts`, lines 94-97

### Purpose:
Verify that the header reads "Carl Nordenbrink" (Req. 5).

### Assertion expectation:
The h1 has exactly that text.

## Test 46

### File residence:
`tests/browser/landing.spec.ts`, lines 99-105

### Purpose:
Verify that the header is at the top left (Req. 6).

### Assertion expectation:
Its text lies within the left half and the top quarter of the screen.

## Test 47

### File residence:
`tests/browser/landing.spec.ts`, lines 107-110

### Purpose:
Verify that the tagline reads "Software Engineer in Lahti, Finland." (Req. 7).

### Assertion expectation:
A line with exactly that text is visible.

## Test 48

### File residence:
`tests/browser/landing.spec.ts`, lines 112-116

### Purpose:
Verify that the tagline is at the bottom right (Req. 8).

### Assertion expectation:
Its text lies within the right half and the bottom quarter of the screen.

## Test 49

### File residence:
`tests/browser/landing.spec.ts`, lines 118-122

### Purpose:
Verify that the intro line starts as "Maintainable software by default." (Req. 9).

### Assertion expectation:
Exactly that text, as the screen shows it.

## Test 50

### File residence:
`tests/browser/landing.spec.ts`, lines 124-130

### Purpose:
Verify that the intro line's adjectives come in the order of the list (Req. 10).

### Assertion expectation:
Every 2.6 s the word turns: Maintainable, Accessible, Secure, Tested, Sustainable, Usable, Robust, Available.

## Test 51

### File residence:
`tests/browser/landing.spec.ts`, lines 132-140

### Purpose:
Verify that the intro line is at the centre of the screen (Req. 11).

### Assertion expectation:
Its text is centred within 2 px, across and down.

## Test 52

### File residence:
`tests/browser/landing.spec.ts`, lines 142-147

### Purpose:
Verify that the intro line is above the two buttons (Req. 12).

### Assertion expectation:
Its bottom is at or above the top of both buttons.

## Test 53

### File residence:
`tests/browser/landing.spec.ts`, lines 149-155

### Purpose:
Verify that the word turns every 2.6 seconds, and the last into the first (Req. 13).

### Assertion expectation:
After 8 turns of 2.6 s the word is "Maintainable" again.

## Test 54

### File residence:
`tests/browser/landing.spec.ts`, lines 157-175

### Purpose:
Verify that the word turns by fading (Req. 14).

### Assertion expectation:
After 2.6 s no word is shown for at least 0.35 s, while the word fades out, before the next is shown.

## Test 55

### File residence:
`tests/browser/landing.spec.ts`, lines 177-183

### Purpose:
Verify that the intro line's word stays on a device set to reduce motion (Req. 15).

### Assertion expectation:
With reduced motion, after 5.2 s the word is still "Maintainable".

## Test 56

### File residence:
`tests/browser/landing.spec.ts`, lines 185-188

### Purpose:
Verify that the buttons read "Portfolio" and "Contact" (Req. 16).

### Assertion expectation:
The two links, in that order.

## Test 57

### File residence:
`tests/browser/landing.spec.ts`, lines 190-194

### Purpose:
Verify that "Portfolio" leads to the portfolio page (Req. 17).

### Assertion expectation:
A click ends at /portfolio/.

## Test 58

### File residence:
`tests/browser/landing.spec.ts`, lines 196-200

### Purpose:
Verify that "Contact" leads to the contact page (Req. 18).

### Assertion expectation:
A click ends at /contact/.

## Test 59

### File residence:
`tests/browser/landing.spec.ts`, lines 202-207

### Purpose:
Verify that the "Portfolio" button has a colour of its own (Req. 19).

### Assertion expectation:
Its text colour differs from that of "Contact".

## Test 60

### File residence:
`tests/browser/landing.spec.ts`, lines 209-212

### Purpose:
Verify that the landing page's background shows the rain, in green (Req. 20).

### Assertion expectation:
The canvas gets painted pixels, and none whose green is more than 8 below its red or blue.

## Test 61

### File residence:
`tests/browser/landing.spec.ts`, lines 214-217

### Purpose:
Verify that the rain is never drawn behind the text, the logo or the buttons (Req. 21).

### Assertion expectation:
No painted pixel of the canvas lies within the box of a heading, paragraph, link or the logo.

## Test 62

### File residence:
`tests/browser/landing.spec.ts`, lines 219-224

### Purpose:
Verify that no rain falls on a device set to reduce motion (Req. 22).

### Assertion expectation:
With reduced motion, once the network is idle and two frames have passed, the canvas has no painted pixel.

## Test 63

### File residence:
`tests/browser/landing.spec.ts`, lines 226-232

### Purpose:
Prevent the intro line's word from vanishing or stacking when its fade does not run, as in a tab in the background.

### Assertion expectation:
With the fade switched off, two turns show "Secure" alone; the old code showed no word after the first.

## Test 64

### File residence:
`tests/browser/landing.spec.ts`, lines 234-242

### Purpose:
Enforce the landing page's limit of 14 kB (Rule 28).

### Assertion expectation:
The responses of one load, each gzipped, add up to at most 14000 bytes.

## Test 65

### File residence:
`tests/browser/portfolio.spec.ts`, lines 47-51

### Purpose:
Verify that the portfolio page has the title "Portfolio" at the top centre (Req. 37).

### Assertion expectation:
The heading "Portfolio" is centred within 2 px and ends in the top quarter of the screen.

## Test 66

### File residence:
`tests/browser/portfolio.spec.ts`, lines 53-56

### Purpose:
Verify that the portfolio page has the tabs Browse and Overview (Req. 38).

### Assertion expectation:
Two tabs, "Browse" and "Overview".

## Test 67

### File residence:
`tests/browser/portfolio.spec.ts`, lines 58-61

### Purpose:
Verify that the portfolio page opens on Browse (Req. 39).

### Assertion expectation:
The tab Browse has aria-selected="true".

## Test 68

### File residence:
`tests/browser/portfolio.spec.ts`, lines 63-67

### Purpose:
Verify that the bottom bar links to the account on GitHub (Req. 40).

### Assertion expectation:
The footer's GitHub link goes to https://github.com/cnordenb.

## Test 69

### File residence:
`tests/browser/portfolio.spec.ts`, lines 69-73

### Purpose:
Verify that the search bar reads "Search by tech or skill, eg. "Rust" or "CI/CD"" (Req. 47).

### Assertion expectation:
Its placeholder is exactly that.

## Test 70

### File residence:
`tests/browser/portfolio.spec.ts`, lines 75-79

### Purpose:
Verify that typing in the search bar narrows the list (Req. 48).

### Assertion expectation:
"pyth" leaves only the project crapper.

## Test 71

### File residence:
`tests/browser/portfolio.spec.ts`, lines 81-84

### Purpose:
Verify that Browse has a "Sort by" menu (Req. 49).

### Assertion expectation:
The options "Recently updated", "Name" and "Size".

## Test 72

### File residence:
`tests/browser/portfolio.spec.ts`, lines 86-91

### Purpose:
Verify that "Filters" opens a popup of the possible filters (Req. 53).

### Assertion expectation:
A checkbox for each tag: CSS, Python, TypeScript, React, pytest, LCOV, Node.js.

## Test 73

### File residence:
`tests/browser/portfolio.spec.ts`, lines 93-98

### Purpose:
Verify that choosing a filter narrows the list (Req. 54).

### Assertion expectation:
Node.js leaves ledgerly and passgen.

## Test 74

### File residence:
`tests/browser/portfolio.spec.ts`, lines 100-108

### Purpose:
Verify that the list of projects scrolls (Req. 55).

### Assertion expectation:
With 40 projects the list has overflow-y auto and is taller inside than out.

## Test 75

### File residence:
`tests/browser/portfolio.spec.ts`, lines 110-125

### Purpose:
Prevent Browse's scrollbar showing on hover only, over the projects, in some browser (regression).

### Assertion expectation:
Browser's scrollbar "none"; track 30 px; thumb as tall as the share in view, at the end at the list's; projects clear.

## Test 76

### File residence:
`tests/browser/portfolio.spec.ts`, lines 127-131

### Purpose:
Verify that each project shows its name, KLOC, description, tags and last commit (Req. 56).

### Assertion expectation:
crapper's entry reads its name, 3.0 KLOC, its description, Python, pytest, LCOV and "Last commit 01.11.2026".

## Test 77

### File residence:
`tests/browser/portfolio.spec.ts`, lines 133-138

### Purpose:
Verify that each project links to its repository on GitHub, in a new tab (Req. 57).

### Assertion expectation:
crapper's link goes to https://github.com/cnordenb/crapper with the target _blank.

## Test 78

### File residence:
`tests/browser/portfolio.spec.ts`, lines 140-144

### Purpose:
Verify that Overview has a pie chart of the languages (Req. 58).

### Assertion expectation:
An image named "Languages: TypeScript 50%, CSS 25%, Python 25%".

## Test 79

### File residence:
`tests/browser/portfolio.spec.ts`, lines 146-150

### Purpose:
Verify that each slice of the pie chart covers its language's share of the pie (Req. 59).

### Assertion expectation:
For a catalogue of TypeScript 7000 lines and CSS 3000, sampled over the pie: 70% and 30%.

## Test 80

### File residence:
`tests/browser/portfolio.spec.ts`, lines 152-162

### Purpose:
Verify that each language is drawn in the colour the catalogue gives it, in the pie and the legend (Req. 61).

### Assertion expectation:
TypeScript, CSS and Python: slices and legend squares in #3178C6, #663399 and #3572A5, in that order.

## Test 81

### File residence:
`tests/browser/portfolio.spec.ts`, lines 164-168

### Purpose:
Verify that Overview has a table of the total and average KLOC (Req. 62).

### Assertion expectation:
The table named Size reads "Total KLOC 12.0" and, after it, "Average KLOC per project 4.0".

## Test 82

### File residence:
`tests/browser/portfolio.spec.ts`, lines 170-173

### Purpose:
Verify that Overview has a commit graph, live from GitHub through the server (Req. 63).

### Assertion expectation:
From the server's answer, an image named "1,234 contributions in the last year".

## Test 83

### File residence:
`tests/browser/portfolio.spec.ts`, lines 175-180

### Purpose:
Verify that each day of the commit graph is in its week's column and weekday's row, as GitHub's (Req. 63).

### Assertion expectation:
11 days over 3 weeks: each in its column and row, filled with the legend's colour for its level.

## Test 84

### File residence:
`tests/browser/portfolio.spec.ts`, lines 182-193

### Purpose:
Verify that the commit graph names each month above its first week, but the first only with 3 weeks' room (Req. 63).

### Assertion expectation:
A year from 2025-11-16: Nov over week 0, Dec over 3 and so on, 13 names. From 2025-11-23: Dec over 2, no Nov first.

## Test 85

### File residence:
`tests/browser/portfolio.spec.ts`, lines 195-210

### Purpose:
Verify that the Overview tab has the code graph: lines added up, removed down, each day (Req. 65).

### Assertion expectation:
Named "1,600 lines added and 900 removed in the last 3 days"; bars 12 up, 3 down, 4 up, 6 down, by tip; all inside it.

## Test 86

### File residence:
`tests/browser/portfolio.spec.ts`, lines 212-223

### Purpose:
Prevent Overview scrolling, or its graphs growing past their box, on a wide screen (regression).

### Assertion expectation:
On a tablet, a laptop and a desktop, #overview is no taller and no wider than its box.

## Test 87

### File residence:
`tests/browser/portfolio.spec.ts`, lines 225-239

### Purpose:
Prevent Overview's styles from pushing Browse's projects to the right (regression).

### Assertion expectation:
The text of each project's name and description starts 0 px from the left edge of the list, for all 3 projects.

## Test 88

### File residence:
`tests/browser/portfolio.spec.ts`, lines 241-251

### Purpose:
Prevent the search bar's style from reaching the filters' checkboxes, which it made huge and pushed right.

### Assertion expectation:
Each checkbox in the open Filters popup is 20 by 20 px, its left edge on the popup's inner left edge.

## Test 89

### File residence:
`tests/browser/site.spec.ts`, lines 53-61

### Purpose:
Verify that the logo at the top of the contact and portfolio pages leads to the landing page (Req. 23).

### Assertion expectation:
Clicking the link Home in the banner of either page opens /.

## Test 90

### File residence:
`tests/browser/site.spec.ts`, lines 69-81

### Purpose:
Enforce that the landing and contact pages never scroll (Rule 29).

### Assertion expectation:
At five screen sizes, neither page is taller or wider than the screen.

## Test 91

### File residence:
`tests/browser/site.spec.ts`, lines 83-95

### Purpose:
Enforce the same UX on every device (Rule 30).

### Assertion expectation:
At five screen sizes, every part of every page lies wholly within the screen.

## Test 92

### File residence:
`tests/browser/site.spec.ts`, lines 97-112

### Purpose:
Enforce the automatic choice of light or dark mode, on every page but the landing page, always dark (Rule 31).

### Assertion expectation:
The portfolio and contact pages' text and background colours differ between light and dark; the landing page's do not.

## Test 93

### File residence:
`tests/browser/site.spec.ts`, lines 117-119

### Purpose:
Enforce WCAG 2.2 AA on the landing page, in light and dark mode (Rule 38).

### Assertion expectation:
axe-core finds no WCAG 2.2 A or AA violation, and no text whose contrast it cannot judge, the rain hidden.

## Test 94

### File residence:
`tests/browser/site.spec.ts`, lines 121-128

### Purpose:
Enforce WCAG 2.2 AA on the portfolio page, Browse and Overview, in light and dark mode (Rule 38).

### Assertion expectation:
axe-core finds no violation, and no text outside a drawn chart whose contrast it cannot judge, on either tab.

## Test 95

### File residence:
`tests/browser/site.spec.ts`, lines 130-132

### Purpose:
Enforce WCAG 2.2 AA on the contact page, in light and dark mode (Rule 38).

### Assertion expectation:
axe-core finds no WCAG 2.2 A or AA violation, and no text whose contrast it cannot judge.

## Test 96

### File residence:
`tests/maintainability/catalogue.test.ts`, lines 6-8

### Purpose:
Verify that the settings can be read, so that a slip of the hand is named before it goes live (Rule 3).

### Assertion expectation:
parseSettings reads server/github.json: account, hidden, codeGraph, #rrggbb colours, frameworks, technologies.

## Test 97

### File residence:
`tests/maintainability/code.test.ts`, lines 51-53

### Purpose:
Enforce TypeScript, CSS and HTML as the only code (Rule 5).

### Assertion expectation:
No file in server/, src/, tests/ or web/ but .ts, .css, .html, .json, .svg, .png, .ico and .example.

## Test 98

### File residence:
`tests/maintainability/code.test.ts`, lines 55-62

### Purpose:
Enforce that the code has no comments (Rule 10).

### Assertion expectation:
No comment in a .ts file, no "/*" in a .css file, no "<!--" in an .html file.

## Test 99

### File residence:
`tests/maintainability/code.test.ts`, lines 64-66

### Purpose:
Enforce that no function is longer than 60 lines of code (Rule 11).

### Assertion expectation:
Every function in a .ts file has at most 60 lines that are not blank.
