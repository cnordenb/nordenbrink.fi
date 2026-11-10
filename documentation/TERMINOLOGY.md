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
header - the heading "Carl Nordenbrink" at the top centre of a page (Req. 4)
tagline - the line "Software Engineer" below the header (Req. 5)
logo - the image web/logo.svg, a copy of nordenbrink.fi/brand/logo.svg
intro line - the line "[adjective] software by default", whose adjective fades into the next every 3 seconds (Req. 6)
landing page - the page at /: the logo top left, the header, the tagline, the intro line and two buttons (Req. 2-7)
contact form - the form for a name, an email address and a message, which the server mails on (Req. 8)
contact page - the page at /contact/: the header, the tagline and the contact form (Req. 8)
server - server/main.ts: serves the website and takes the contact form's messages at /api/contact
proxy - a web server in front of the server, e.g. nginx, which adds each visitor's address to X-Forwarded-For
portfolio page - the page at /portfolio/, with the tabs Browse and Overview (Req. 9)
project - one repository shown on the portfolio page: its name, description, address, date and tags
tag - a language, framework or technology of a project, e.g. "Python", "pytest" or "Node.js"
KLOC - thousands of lines of code, e.g. 4.2 KLOC
catalogue - web/portfolio/projects.json: every project, its tags and its lines of code per language, kept by hand
Browse - the tab of the portfolio page that searches, sorts and filters the projects by tag (Req. 10-13)
commit graph - bars of the commits made in each of the last 12 weeks, fetched live from GitHub's public events
Overview - the tab of the portfolio page with a pie chart of languages, a table of KLOC and the commit graph (Req. 14)
build - "npm run build": the TypeScript in src/ compiled into web/js/, the JavaScript that the pages load
unit test - a test that Node runs on the code alone, in tests/unit/
browser test - a test that opens the website in Chromium with Playwright, in tests/browser/
maintainability test - a test of the rules for the code, in tests/maintainability/
mutant - a small change that mutator makes to the code on purpose; it survives when no test fails on it
