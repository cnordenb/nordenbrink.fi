# Rules

Rule 0: All commits must be made by humans. AI agents may not commit, per policy stated in CONTRIBUTING.md.

Rule 1: The intended UI and behaviour of portfolioshowoff is defined by REQUIREMENTS.md.

Rule 2: Only the chief developer (Carl Nordenbrink @cnordenb) may modify REQUIREMENTS.md. To others and to AI
agents, REQUIREMENTS.md is read-only.

Rule 3: Must be as easy as possible for humans to maintain with as few steps as possible.

Rule 4: Must have tests to ensure the project still works every push.

Rule 5: TypeScript, CSS, and HTML only.

Rule 6: Tests will be documented, without excess clutter, text or story-telling, in TESTS.md.

Rule 7: Must keep up-to-date MAINTAINER.md which explains pedagogically for humans how to maintain the project.

Rule 8: MAINTAINER.md should be beginner-friendly, stick to the essential stuff (don't clutter it with unnecessary
details), and have a table of contents. The steps of the most common maintenance task should always be the first
chapter. Never insert content to before that guide.

Rule 9: The project's terms are defined in TERMINOLOGY.md, one term a line of at most 120 characters, each line using
only terms defined above it.

Rule 10: No comments allowed in the code.

Rule 11: No function may exceed 60 LOC. This applies to code.

Rule 12: No LOC may exceed 120 characters. This applies to code.

Rule 13: No file may exceed 400 LOC. This applies to code.

Rule 14: No folder may exceed 7 files. Root may exceptionally contain up to 8 files. This rule does not apply to
documentation/DEVLOG/ nor to server/.

Rule 15: No two files in this project may have identical file name. This rule does not apply to "SKILL.md" nor "index.html".

Rule 16: Document development and changes in DEVLOG.

Rule 17: DEVLOG should never refer to any person(s), actor(s) or AI agent(s). Everything is described passively:
something was decided, something was discovered, a question was posed. Never "the chief developer asked" or the like.
Blame is already automatically logged with commits for designated responsibility, there is no need to mention anyone in
DEVLOG. Obvious exceptions that this rule does not apply to: conceptual general actors ("the user"), a file name and not
a person ("MAINTAINER.md").

Rule 18: DEVLOG may not exceed 1000 lines. DEVLOG parts will be DEVLOG1.md, DEVLOG2.md, etc.

Rule 19: Every DEVLOG file needs a table of contents at the start from which the reader can jump to any day.

Rule 20: A DEVLOG entry is always a day (titled date (YYYY-MM-DD)). The entry may have sub-sections timestamped with
hh:mm:ss.

Rule 21: Every new addition to DEVLOG entry must be timestamped with date if it is the first addition of the day and time
hh:mm:ss if first addition of current minute.

Rule 22: When splitting up the DEVLOG and starting a new DEVLOG file, a day entry may never be broken up unless a day takes up over 1000 lines. If 1000 lines
is reached, current day entry is moved in its entirety to a new file.

Rule 23: DECISIONS.md must list the decisions made in DEVLOG and refer to the date and time (if available) in the
relevant DEVLOG where each was made.

Rule 25: A test makes one check and tests one thing only. A test is written only to cover a requirement, a rule or to catch
again a bug that was found before (a regression test); no test is written for its own sake. A test may not test something that another test already tests.

Rule 26: The following (not exhaustive) is not considered code (contingent on rules 10-13): *.md, *.json, *.txt

Rule 27: ub-mode must always be used in development.

Rule 28: Landing page may not exceed 14kb.

Rule 29: no page scrolling is allowed in landing page nor in contact page.

Rule 30: UX must be the same for all devices (desktop, phone, tablet).

Rule 31: Every page but the landing page will automatically decide whether to use dark mode or light mode. The
landing page is always in dark mode.

Rule 32: This website is a SPA. Each page has its own index.html.

Rule 33: npm install is strictly forbidden. npm ci may be used instead.

Rule 34: A requirement must be one thing and one thing only.

Rule 35: A requirement must contain the verb "will".

Rule 36: A requirement must be evaluable with yes or no.

Rule 37: A requirement may not be a non-functional requirement.

Rule 38: The website must meet WCAG 2.2 level AA.