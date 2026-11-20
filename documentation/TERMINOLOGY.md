requirement - a numbered statement in REQUIREMENTS.md of what the project must do, e.g. "Requirement 4"
rule - a numbered statement in RULES.md of how the project must be made and kept, e.g. "Rule 12"
chief developer - the person who alone writes the requirements, named in Rule 2
test - a check of the project, run on every push and listed by its number in TESTS.md, e.g. "Test 15"
log - the development log in documentation/DEVLOG/: what changed in the project, why, and what is left
part - one file of the log, DEVLOG1.md, DEVLOG2.md and so on, each of at most 1000 lines
day - the entry of the log for one date, titled by it, e.g. "2026-11-02", never split between two parts
section - one change recorded under its day, titled by its time if it was the first written in that minute
decision - a choice made in a section and listed by subject in DECISIONS.md, with a link to that section
question - a numbered point for the chief developer at the end of a section, open until a later section answers it
website - the pages that portfolioshowoff serves, each from a folder of web/ with its own index.html (Rule 32)
page - one address of the website, e.g. the landing page at / or the contact page at /contact/
header - the heading "Carl Nordenbrink" at the top left of the landing page (Req. 4)
tagline - the line "Software Engineer in Lahti, Finland." at the bottom right of the landing page (Req. 5)
logo - the monogram CN of nordenbrink.fi/brand/logo.svg, redrawn in one colour and kept in web/logo.svg
icon - the logo in navy, as web/logo.svg draws it, shown in the browser's tab
intro line - the line "[adjective] software by default.", whose adjective fades into the next every 2.6 s (Req. 6)
landing page - the page at /: the header, the logo above the intro line, two buttons and the tagline (Req. 2-7)
glyph - one of the 57 shapes of the code in the film The Matrix: mirrored katakana, digits and marks, e.g. "Z"
sign - one square of a grid over the screen, showing one glyph, which turns into another about twice a second
rain - the green signs in the landing page's background, lit by falling light, never behind its text, logo or buttons
reference - github.com/Rezmason/matrix, whose digital rain the rain is made to look like
glyph sheet - web/glyphs.svg: the glyphs in one column, as the reference shows them
tip - the lowest sign of a wave of the rain's light, drawn pale in dark mode and dark in light mode
level - how brightly a sign of the rain is lit at a moment: 0, dark, to 24, and 25 for a tip
glow - the soft light around the rain's lit signs, strongest around the brightest
coat - one of the three drawings the rain is laid from: the signs' cores, their bolder rims, and the glow
top bar - the top of every page: the header on the landing page, elsewhere the logo as a link home and the page's title
contact form - the form for a name, an optional email address and a message, which the server mails on (Req. 8)
contact page - the page at /contact/: the top bar with the title "Contact", the contact form and a link to LinkedIn
server - server/main.ts: serves the website, and answers its requests under /api/, e.g. the contact form's messages
proxy - a web server in front of the server, e.g. nginx, which adds each visitor's address to X-Forwarded-For
portfolio page - the page at /portfolio/, with the tabs Browse and Overview (Req. 9)
project - a public repository of the account, not a fork, on the portfolio page: name, description, address, date, tags
tag - a language, framework or technology of a project, e.g. "Python", "pytest" or "Node.js"
KLOC - thousands of lines of code, e.g. 4.2 KLOC
language colour - the colour GitHub gives a language, e.g. #3572A5 for Python, in its pie slice and legend square
catalogue - web/portfolio/projects.json, kept by hand: every project, its tags, lines per language, language colours
Browse - the tab of the portfolio page that searches, sorts and filters the projects by tag (Req. 10-13)
contribution - what GitHub counts for an account on a day: a commit, a pull request, an issue or a review
commit graph - GitHub's graph of the catalogue's account: a square a day for a year, by week, shaded by contributions
Overview - the tab of the portfolio page with a pie chart of languages, a table of KLOC and the commit graph (Req. 14)
Other - the slice of Overview's pie chart for all the languages after the five largest, when there are more than six
build - "npm run build": the TypeScript in src/ compiled into web/js/, the JavaScript that the pages load
unit test - a test that Node runs on the code alone, in tests/unit/
browser test - a test that opens the website in Chromium with Playwright, in tests/browser/
maintainability test - a test of the rules for the code, in tests/maintainability/
tunnel - Cloudflare Tunnel: carries visitors from Cloudflare to the proxy at home, without an open port
runner - a GitHub Actions program on the machine of the server, which puts a commit there once its tests passed
mutant - a small change that mutator makes to the code on purpose; it survives when no test fails on it
