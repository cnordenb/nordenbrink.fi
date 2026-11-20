[![GitHub last commit](https://img.shields.io/github/last-commit/cnordenb/portfolioshowoff)](#)
[![language](https://img.shields.io/badge/language-TypeScript-3178C6)](#)
[![license](https://img.shields.io/badge/license-MIT-007FFF)](LICENSE)
[![testing](https://img.shields.io/badge/testing-yes-C3FF00)](documentation/TESTS.md)
[![maintainable](https://img.shields.io/badge/maintainable-yes-00FF72)](documentation/MAINTAINER.md)

# portfolioshowoff

## Description

A portfolio website for a software engineer, with a landing page, a portfolio page to browse and sum up the projects, and a contact page, for anyone who wants to see the work and get in touch.

## Usage

You need [Node.js](https://nodejs.org/) 26 or newer. In the project's folder:

```
npm ci
npm start
```

Then open http://127.0.0.1:3000/, not the files themselves nor VS Code's Live Server: the commit graph and the
contact form need this server. For the contact form to send its messages, copy `server/.env.example` to
`server/.env` and fill in a [Resend](https://resend.com/) API key, the inbox to mail and the sender; see
[MAINTAINER.md](documentation/MAINTAINER.md#the-server).

To run the tests, fetch their browser once with `npx playwright install chromium`, then run `npm test`.

## Contributing

Anyone is welcome to open an [issue](https://github.com/cnordenb/portfolioshowoff/issues) to submit a bug report or suggest a new feature. Alternatively, you may fork or copy the repository and take it in any direction you wish.

If you wish to contribute work into this repository, please consult [CONTRIBUTING.md](.github/CONTRIBUTING.md) before any commits or pull requests.

## Maintaining

To keep portfolioshowoff working and up to date, see [MAINTAINER.md](documentation/MAINTAINER.md).

## Acknowledgements

Development of portfolioshowoff was accelerated with Claude Opus 5.5.

The GitHub mark in `web/portfolio/github.svg` is `mark-github` from GitHub's [Octicons](https://github.com/primer/octicons),
under the MIT licence.

The rain on the landing page is made to look like the digital rain of
[Rezmason/matrix](https://github.com/Rezmason/matrix), under the MIT licence: its glyphs, in `web/glyphs.svg`, are
traced from that project's texture and SVG source, and its light, colours and glow follow that project's shaders.
The licence's notice is kept in `web/glyphs.svg`.
