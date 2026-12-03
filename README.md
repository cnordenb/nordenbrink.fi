[![GitHub last commit](https://img.shields.io/github/last-commit/cnordenb/portfolioshowoff)](#)
[![language](https://img.shields.io/badge/language-TypeScript-3178C6)](#)
[![license](https://img.shields.io/badge/license-MIT-007FFF)](LICENSE)
[![testing](https://img.shields.io/badge/testing-yes-C3FF00)](documentation/TESTS.md)
[![maintainable](https://img.shields.io/badge/maintainable-yes-00FF72)](documentation/MAINTAINER.md)

# portfolioshowoff

## Description

A portfolio website for a software engineer, with a landing page, a portfolio page to browse and sum up the projects, and a contact page, for anyone who wants to see the work and get in touch.

## Requirements

To build and test the website:

- [Node.js](https://nodejs.org/) 26 or newer, as `package.json` asks; `npm ci`, `npm run build` and `npm test` run on
  it.
- Chromium for the tests, fetched once with `npx playwright install chromium`.

To run the server, the website's backend:

- Node.js 22.18 or newer, which runs the server's TypeScript as it is (`node -p process.features.typescript` says
  `strip`). Node.js 26 has no build for 32-bit ARM, so a 32-bit Raspberry Pi runs the server on Node.js 22.
- No npm packages: the server uses only Node.js. It does need the pages' JavaScript in `web/js/`, which
  `npm run build` writes; build it where Node.js 26 is, and copy it along with the rest.
- A public GitHub account, named as `account` in `server/github.json`, with the projects as its repositories. The
  same file lists the repositories to keep off the website (`hidden`), the code graph's picture (`codeGraph`), the
  languages' colours, and the topics shown as frameworks and technologies.
- Outgoing HTTPS to `github.com`, `api.github.com` and `raw.githubusercontent.com`; to `api.resend.com` for the
  contact form; and to Forgejo, if one is set.
- The settings in `server/.env`: copy `server/.env.example` and fill it in. Each may be left out; the server then
  says on start what is missing.

| Setting | What it is | Left out |
| --- | --- | --- |
| `KLOC_COUNTER` | The folder of a clone of [repo-kloc-counter](https://github.com/cnordenb/repo-kloc-counter), which counts each project's lines | Every project has 0 lines, so Browse shows none: it leaves out projects under 0.5 KLOC |
| `RESEND_API_KEY` | An API key of [Resend](https://resend.com/), which sends the contact form's messages | The contact form says it is not set up |
| `MAIL_TO` | The inbox the messages go to | As above |
| `MAIL_FROM` | The sender, on a domain verified at Resend, such as `Website Contact <noreply@example.com>` | As above |
| `FORGEJO_URL` | The address of a Forgejo whose commits Overview shows, under the same account name | Overview says the commits could not be loaded from Forgejo |
| `FORGEJO_TOKEN` | A Forgejo access token, if that Forgejo needs one to show the commits | The commits are fetched without one |
| `PORT`, `HOST` | Where the server listens | `3000` on `127.0.0.1` |
| `CATALOGUE_FILE` | Where the server keeps the projects it has fetched and counted | `server/catalogue.json` |

The server listens on `127.0.0.1` only, so to put the website online, set a web server such as nginx in front of
it; see [MAINTAINER.md](documentation/MAINTAINER.md#the-server).

## Usage

In the project's folder:

```
npm ci
npm start
```

Then open http://127.0.0.1:3000/, not the files themselves nor VS Code's Live Server: the commit graphs, the projects
and the contact form need this server.

To run the tests: `npm test`.

## Contributing

Anyone is welcome to open an [issue](https://github.com/cnordenb/portfolioshowoff/issues) to submit a bug report or suggest a new feature. Alternatively, you may fork or copy the repository and take it in any direction you wish.

If you wish to contribute work into this repository, please consult [CONTRIBUTING.md](.github/CONTRIBUTING.md) before any commits or pull requests.

## Maintaining

To keep this project working and up to date, see [MAINTAINER.md](documentation/MAINTAINER.md).

## Acknowledgements

Development was accelerated with Claude Opus 5.5.

The GitHub mark in `web/portfolio/github.svg` is `mark-github` from GitHub's [Octicons](https://github.com/primer/octicons),
under the MIT licence.

The rain on the landing page is made to look like the digital rain of
[Rezmason/matrix](https://github.com/Rezmason/matrix), under the MIT licence: its glyphs, in `web/glyphs.svg`, are
traced from that project's texture and SVG source, and its light, colours and glow follow that project's shaders.
The licence's notice is kept in `web/glyphs.svg`.
