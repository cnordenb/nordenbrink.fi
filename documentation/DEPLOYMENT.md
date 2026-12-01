# portfolioshowoff: going live

1. [Where things stand](#where-things-stand)
2. [The target](#the-target)
3. [Work left in the code](#work-left-in-the-code)
   - [The contact page on the current backend](#the-contact-page-on-the-current-backend)
   - [The catalogue, refreshed once a day](#the-catalogue-refreshed-once-a-day)
   - [repo-kloc-counter, used as it is](#repo-kloc-counter-used-as-it-is)
   - [The deploy job](#the-deploy-job)
4. [Set the Raspberry Pi up, once](#set-the-raspberry-pi-up-once)
5. [Go live](#go-live)
6. [Check, and go back](#check-and-go-back)
7. [Open questions](#open-questions)

This is the plan for putting portfolioshowoff at nordenbrink.fi. Commands in angle brackets, such as `<user>`, are to
be filled in. Nothing here has been run on the Raspberry Pi yet: where a fact about it is not known, the step starts
by finding it out.

## Where things stand

| Part | State |
| --- | --- |
| nordenbrink.fi | Live: static HTML and CSS, served by nginx on a Raspberry Pi with Linux, behind a Cloudflare Tunnel. |
| `cloudflared` | Runs as a service on the Pi. Not to be changed. |
| Contact form | Live and working at nordenbrink.fi/contact. Its backend, the contact server, stays: `/opt/contact-server/`, the service `contact-server`, on `127.0.0.1:3000`; nginx passes `/api/` on to it. |
| Landing page, portfolio page, contact page | Built in this repository, tested, not live. |
| Commit graph | Done: the server reads it from GitHub at most once an hour. |
| Catalogue | Done: the server reads it from GitHub once a day. A project's tag and all its lines are of its main language. |
| Code graph | Done: the server reads it from the profile's repository at most once an hour. |
| Releases | Not done: a commit to `master` should go live by itself. |
| Node.js 26 on the Pi | Not known. |

## The target

```mermaid
flowchart LR
  visitor["Visitor"] --> cloudflare["Cloudflare"]
  cloudflare -- "tunnel" --> cloudflared["cloudflared"]
  cloudflared --> nginx["nginx"]
  nginx -- "/, /portfolio/, /api/ but /api/contact" --> node["portfolioshowoff's server, 127.0.0.1:3000"]
  nginx -- "the contact form's messages" --> backend["the current contact backend"]
  nginx -- "what the new website does not have" --> old["the old website's folder"]
  node -- "once a day" --> github["GitHub API"]
  push["A commit on master"] --> actions["GitHub Actions: tests"]
  actions -- "passed" --> runner["Runner on the Pi: pull, build, restart"]
  runner --> node
```

What was decided, on 2026-11-20:

- **One machine.** Everything stays on the Raspberry Pi: nginx, the tunnel, the contact backend and the new server.
- **The contact backend stays.** The new contact page replaces the old one's look, and sends to the backend that
  works today. This repository's own `/api/contact`, with Resend, is not used live.
- **The old pages stay reachable.** Posts, Utils, Games, uhui and the rest are not deleted and still answer at their
  addresses, but no new page links to them. Only where an address is in both, `/` and `/contact/`, the new page wins.
- **The server refreshes the catalogue itself**, once a day, and commits nothing (Rule 0).
- **KLOC come from repo-kloc-counter**, github.com/cnordenb/repo-kloc-counter.
- **Framework and technology tags come from each repository's topics** on GitHub. Replaced on 2026-11-23: topics
  are not used; a project's tag is its main language, and repo-kloc-counter is used as it is.
- **Every commit on `master` goes live** through a self-hosted GitHub Actions runner on the Pi, after the tests pass.

## Work left in the code

Each is a change like any other: tests, `TESTS.md`, `MAINTAINER.md`, the log. Do them in this order; the first and
the last are needed to go live, the two in the middle can follow after.

### The contact page on the current backend

The contact server, `contact-server/server.js` of the old website, takes `POST /api/contact` with JSON of `name`,
`email`, `message` and the hidden `website`, and answers `{ ok }` or `{ ok, error }` with the HTTP status. The new
form sends just that, to the same address, and reads the status and `error`: it works with the contact server as it
is. Three things differ:

1. **The email address.** The new page lets it be empty; the contact server answers 400, "All fields are
   required." The contact server is changed, not the page: it cannot tell a real address from a made-up one, so
   asking for one stops nobody. In `/opt/contact-server/server.js`, and in the old website's repository:
   - ask for the name and the message only: `if (!cleanName || !cleanMessage)`;
   - check the address only when one is given: `if (cleanEmail && !isEmail(cleanEmail))`;
   - send `reply_to` only when one is given, and write the mail's first line without `<>` when there is none.

   Then `sudo systemctl restart contact-server`, and try both, with and without an address:

   ```
   curl -X POST http://127.0.0.1:3000/api/contact -H 'Content-Type: application/json' \
     -d '{"name":"Test","email":"","message":"Without an address."}'
   ```

   It must answer `{"ok":true}`, and the mail must arrive. Do this before going live; the old contact page works
   with it as before.
2. **The limit.** Requirement 35 allows 3 messages a day from one visitor's IP, the day as it is in Helsinki. The
   contact server has a limit of its own; replace it, in the same change as the email address, with what
   `createLimiter` in `server/contact.ts` does: per address, from the last entry of `X-Forwarded-For`, count every
   message of the day, the day found with `new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Helsinki" })`,
   and answer 429 to the fourth. Then send four messages with the `curl` above: the fourth must answer 429.
3. **The port.** Both servers default to 3000. The contact server keeps it; the new server runs on 3001.

### The catalogue, refreshed once a day

Done on 2026-11-23; `MAINTAINER.md`, under The catalogue, says how it works.

1. **In the code:** `server/sync.ts` reads the account's repositories once a day, without a token, counts a
   repository's lines only after a push to it, and the server serves the catalogue at `/api/catalogue`. Forks and
   the repositories in `hidden` of `server/github.json` are left out; archived repositories are shown. A
   project's only tag is its main language, as GitHub names it; topics are not used. A language without a colour
   is drawn in the muted grey. `web/portfolio/projects.json` is gone.
2. **On the Pi**, in `/srv/portfolioshowoff/server/.env`, which the runner never touches:

   ```
   KLOC_COUNTER=/srv/repo-kloc-counter
   CATALOGUE_FILE=/var/lib/portfolioshowoff/catalogue.json
   ```

   The first start then reads and counts everything, which takes about half a minute behind the answers: the page
   shows the projects at once, with 0.0 KLOC until each is counted. It costs, of the hour's 60 requests, one for
   the list and at least one for each repository; a restart after it, which every release is, costs none. Without
   `CATALOGUE_FILE`, the server keeps the catalogue in `server/catalogue.json`, which Git leaves out; on the Pi,
   the setting keeps it with the server's other data.
3. **Left: the requirement.** A draft for `REQUIREMENTS.md`, which only the chief developer may change:

   > 15. The portfolio page's projects, their descriptions, dates, languages and KLOC will be read from the
   > account's public repositories on GitHub by the server, once a day, without anything being committed. A
   > project's tag is the main language GitHub names for its repository, and its KLOC are counted under it.

### repo-kloc-counter, used as it is

repo-kloc-counter is a web page in JavaScript. It counts through GitHub's API and raw files, without cloning, and
leaves out blank lines and, in the common languages, comments. `countRepository(fetch, { owner, repo }, onProgress)`
in its `src/count.js` returns `{ files, lines, missed, truncated }`. It was decided on 2026-11-23 not to change it:

1. **One total for a repository.** The server puts it under the repository's main language, so the pie chart is of
   main languages, and a repository without a main language shows 0.0 KLOC.
2. **Loaded as a file.** The server imports `src/count.js` from the folder `KLOC_COUNTER` names; the counter needs
   no `exports` and no release for that.
3. **The rate limit.** A count costs one request to the API for each repository; the files come from
   raw.githubusercontent.com. Counting only what changed keeps a day far below 60.

It stays its own project, as the ub-mode tools are, since Rule 5 allows TypeScript only here: on the Pi it is
cloned beside this one, at `/srv/repo-kloc-counter`, and the server loads it from the path in `KLOC_COUNTER` in
`server/.env`. A `git pull` there brings a newer counter. Without that setting, as on a developer's machine and
in the tests, the server counts nothing.

### The deploy job

A second job in `.github/workflows/checks.yml`, after the tests:

```yaml
  deploy:
    needs: checks
    if: github.event_name == 'push' && github.ref == 'refs/heads/master'
    runs-on: [self-hosted, nordenbrink]
    concurrency: deploy
    steps:
      - name: Put the commit live
        run: |
          cd /srv/portfolioshowoff
          git init --quiet .
          git fetch --quiet --depth=1 \
            "https://x-access-token:${{ github.token }}@github.com/${{ github.repository }}.git" "${{ github.sha }}"
          git checkout --quiet --force FETCH_HEAD
          npm ci
          npm run build
          sudo systemctl restart portfolioshowoff
          curl --fail --silent --retry 5 --retry-connrefused http://127.0.0.1:3001/ > /dev/null
```

It runs on a push to `master` only, never on a pull request, and only when the job `checks` passed. It fetches with
the token GitHub gives each run, as the job `checks` does, so it works while the repository is private and needs no
token of anyone's own. If the last line fails, the job is red and the Pi runs the commit all the same: go back as in
[Check, and go back](#check-and-go-back).

## Set the Raspberry Pi up, once

You need SSH to the Pi, as today through WireGuard, as root or as a user who may use `sudo`; as root, leave `sudo`
out of the commands.

1. **See what is there.** Note the answers; later steps use them.

   ```
   uname -m
   cat /etc/os-release
   node --version
   nginx -v
   sudo nginx -T | grep -nE 'server_name|root |listen|proxy_pass|location'
   systemctl status contact-server cloudflared --no-pager
   ```

   `uname -m` must say `aarch64`: Node.js 26 has no build for a 32-bit system, which says `armv7l` or `armv6l`. If
   it does, stop: the Pi needs a 64-bit system first. `node --version` shows whether Node.js is there and which. The
   nginx lines show the old website's folder, here called `<old root>`, and `location /api/` passing on to
   `127.0.0.1:3000`, the contact server.
2. **Install Node.js 26**, if `node --version` is missing or below `v26`: fetch `node-v26.<x>.<y>-linux-arm64.tar.xz`
   from nodejs.org, unpack it into `/usr/local`, and check that `node --version` says `v26`.
3. **Make a user and the folders.**

   ```
   sudo useradd --system --create-home --shell /bin/bash portfolio
   sudo mkdir -p /srv/portfolioshowoff /var/lib/portfolioshowoff
   sudo chown portfolio: /srv/portfolioshowoff /var/lib/portfolioshowoff
   ```

4. **Leave the code to the runner.** The first run of [the deploy job](#the-deploy-job) fetches it into
   `/srv/portfolioshowoff`, with `npm ci`, never `npm install` (Rule 33), and builds it. Then write
   `server/.env`, as [The catalogue](#the-catalogue-refreshed-once-a-day) says, and clone the counter:
   `sudo git clone https://github.com/cnordenb/repo-kloc-counter /srv/repo-kloc-counter`. The contact server keeps
   its own `.env`.
5. **Make the server a service.** Write `/etc/systemd/system/portfolioshowoff.service`:

   ```ini
   [Unit]
   Description=portfolioshowoff
   After=network-online.target
   Wants=network-online.target

   [Service]
   User=portfolio
   WorkingDirectory=/srv/portfolioshowoff
   Environment=HOST=127.0.0.1 PORT=3001
   ExecStart=/usr/local/bin/node --env-file-if-exists=server/.env server/main.ts
   Restart=always
   RestartSec=2

   [Install]
   WantedBy=multi-user.target
   ```

   Then `sudo systemctl daemon-reload` and `sudo systemctl enable portfolioshowoff`. It starts with the first
   release, when the code is there. Port 3000 is the contact server's.
6. **Let the runner restart it, and nothing else.** With `sudo visudo -f /etc/sudoers.d/portfolioshowoff`:

   ```
   portfolio ALL=(root) NOPASSWD: /usr/bin/systemctl restart portfolioshowoff
   ```

7. **Install the runner.** On GitHub, in the repository: Settings, Actions, Runners, New self-hosted runner, Linux,
   ARM64. Run the commands it shows as the user `portfolio`, give the runner the label `nordenbrink`, then
   `sudo ./svc.sh install portfolio` and `sudo ./svc.sh start`. The runner calls out to GitHub; no port is opened.
   The registration token on that page is all it needs; no personal token. Before the repository is made public,
   set Settings, Actions, General, "Require approval for all external contributors": a pull request from a stranger
   must never run on the Pi.

## Go live

Until step 3 the old website is untouched and visitors see no change.

1. **Finish the code**: at least [the contact page](#the-contact-page-on-the-current-backend) and
   [the deploy job](#the-deploy-job). Push; the tests pass; the runner puts the commit on the Pi, and
   `curl -I http://127.0.0.1:3001/` there answers `200`.
2. **Keep the old nginx configuration.** `sudo cp /etc/nginx/sites-available/<site> ~/<site>.before`.
3. **Send visitors to the new server first, the old folder second.** In the `server` block of nordenbrink.fi,
   narrow `location /api/` to `location = /api/contact`, which stays with the contact server on 3000, so that
   `/api/catalogue`, `/api/commit-graph` and `/api/code-graph` reach the new server, and replace `location /` with:

   ```nginx
   location / {
     proxy_pass http://127.0.0.1:3001;
     proxy_set_header Host $host;
     proxy_set_header X-Forwarded-For $http_cf_connecting_ip;
     proxy_intercept_errors on;
     error_page 404 = @old;
   }

   location @old {
     root <old root>;
     try_files $uri $uri/ =404;
   }
   ```

   So the landing page is at `/`, the two other pages one folder down, at `/portfolio/` and `/contact/`, each with
   its own `index.html`, as nginx serves a page today; they, their style sheets and scripts are answered by the new
   server. Any other address is answered by the old folder as before: nothing old is moved or deleted.
   `CF-Connecting-IP` is the visitor's address as Cloudflare saw it; nginx itself only sees `cloudflared`.
4. **Check for names in both.** `ls <old root>` beside `ls /srv/portfolioshowoff/web`: an old file with a new file's
   name, such as `site.css` or `logo.svg`, is hidden by the new one. Rename the old one and its links if an old page
   needs it.
5. **Switch.** `sudo nginx -t`, and only if it says `test is successful`, `sudo systemctl reload nginx`.

## Check, and go back

1. **From outside**, not from the Pi: https://nordenbrink.fi/ shows the rain, in light and in dark mode;
   `/portfolio/` lists the projects, and Overview shows the pie and the commit graph; `/contact/` sends a message that
   arrives; `/posts/`, `/utils/`, `/games/` and `/uhui/` still answer.
2. **A release.** Push a small commit: the Actions tab shows `checks` and then `deploy` green, and the change is
   live a few minutes later.
3. **The logs.** `journalctl -u portfolioshowoff -e` for the server, `/var/log/nginx/error.log` for nginx.
4. **Back to the old website**, in a minute: `sudo cp ~/<site>.before /etc/nginx/sites-available/<site>`,
   `sudo nginx -t`, `sudo systemctl reload nginx`. The old folder and the contact backend were never changed.
5. **Back to an earlier commit**: `git revert` it on `master` and push; the runner puts the commit before it live.

## Open questions

1. **The requirement.** The draft under [The catalogue, refreshed once a day](#the-catalogue-refreshed-once-a-day)
   waits to be put into `REQUIREMENTS.md`, or worded otherwise.
2. **The Pi.** Whether it says `aarch64`, and whether Node.js 26 is there: step 1 of
   [Set the Raspberry Pi up, once](#set-the-raspberry-pi-up-once) answers both.
