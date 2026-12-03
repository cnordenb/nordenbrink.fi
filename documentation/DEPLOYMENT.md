# portfolioshowoff: going live

1. [Where things stand](#where-things-stand)
2. [The target](#the-target)
3. [Work left in the code](#work-left-in-the-code)
   - [The contact page on the current backend](#the-contact-page-on-the-current-backend)
   - [The catalogue, refreshed once a day](#the-catalogue-refreshed-once-a-day)
   - [repo-kloc-counter, used as it is](#repo-kloc-counter-used-as-it-is)
   - [The release workflow](#the-release-workflow)
4. [Set the Raspberry Pi up, once](#set-the-raspberry-pi-up-once)
5. [Forgejo on the Pi](#forgejo-on-the-pi)
6. [The runner on this PC](#the-runner-on-this-pc)
7. [Backups on this PC](#backups-on-this-pc)
8. [Go live](#go-live)
9. [Check, and go back](#check-and-go-back)
10. [Open questions](#open-questions)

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
| Releases | Planned: a push to `master` on Forgejo is tested on this PC and copied to the Pi. |
| The Pi | 32-bit (`armv7l`), 921 MiB of memory, 3.1 GB free, Node.js v22.23.0. Node.js 26 has no 32-bit build. |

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
  push["A push to master"] --> forgejo["Forgejo on the Pi"]
  forgejo -- "the release workflow" --> runner["Runner on this PC: tests, build"]
  runner -- "passed: rsync and ssh" --> node
  forgejo -- "push mirror" --> mirror["GitHub"]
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
  Replaced on 2026-12-01: through Forgejo on the Pi and a runner on this PC, as the Pi is 32-bit; see
  [The release workflow](#the-release-workflow).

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
2. **On the Pi**, in `/srv/portfolioshowoff/server/.env`, which a release never touches:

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

### The release workflow

`.forgejo/workflows/release.yml` runs on every push to Forgejo, on the runner on this PC (`runs-on: pc`):

1. the rule check, `npm ci`, Chromium, and `npm test`, on the PC's Node.js 26;
2. `npm run build`, which writes the pages' JavaScript into `web/js/`;
3. `tests/unit/server.test.ts` again on Node.js 22.23.0, the Pi's, with type stripping, as the Pi runs the server;
4. on `master` only, when all of that passed: `rsync` copies `package.json`, `server/`, `src/` and `web/` to
   `/srv/portfolioshowoff/` on the Pi, leaving its `.env` and `catalogue.json` alone, and `ssh` restarts the service
   and checks that it answers on port 3001.

`pi` in the workflow is a host in the runner's `~/.ssh/config`, so the repository names no address. The Pi gets less
than 1 MB of files and never runs `npm ci`: the server needs no package, only Node.js. If the last check fails, the
run is red and the Pi runs the commit all the same: go back as in [Check, and go back](#check-and-go-back).

## Set the Raspberry Pi up, once

The Pi is a 32-bit system (`uname -m` says `armv7l`) with 921 MiB of memory, 920 MiB of swap and 3.1 GB free on its
card. That decides three things:

- **Node.js 22, not 26.** Node.js 26 has no build for 32-bit ARM; Node.js 22, already on the Pi as v22.23.0, has,
  and runs the server's TypeScript by type stripping. The workflow runs the server's tests on that version.
- **No tests and no runner on the Pi.** Playwright has no Chromium for 32-bit ARM, the tests would need more memory
  than the Pi has, and Forgejo Runner has no 32-bit build. They run on this PC.
- **Forgejo's 32-bit build**, `linux-arm-6`, which runs on `armv7l`.

What the Pi then runs, beside nginx, cloudflared and the contact server: the website's server, about 60 to 90 MB,
held under 128 MB; Forgejo, about 150 MB, held near 200 MB; and PostgreSQL, Forgejo's database, which other
programs on the Pi share, with 64 MB of shared buffers. On the card: Forgejo's program, 114 MB; PostgreSQL; their
data, a few MB; at most three backups; and the website, under 1 MB.

You need SSH to the Pi, as today through WireGuard, as a user who may use `sudo`. `<pi-ip>` below is its address on
the home network, <pi-ip>; reserve it in the router, so that it does not change.

1. **Check Node.js.** `which node` gives its path, here called `<node>`, and

which node:  
/run/user/1000/fnm_multishells/10432_1796036286552/bin/node

   `node -p process.features.typescript` must say `strip`.
2. **Make a user and the folders.**

   ```
   sudo apt install rsync
   sudo useradd --system --create-home --shell /bin/bash portfolio
   sudo mkdir -p /srv/portfolioshowoff /var/lib/portfolioshowoff
   sudo chown portfolio: /srv/portfolioshowoff /var/lib/portfolioshowoff
   ```

3. **Write `server/.env`** as the user `portfolio`, with what [The catalogue](#the-catalogue-refreshed-once-a-day)
   says; its folder is made here, as the first release has not run yet:

   ```
   sudo -u portfolio mkdir -p /srv/portfolioshowoff/server
   sudo -u portfolio vim /srv/portfolioshowoff/server/.env
   sudo chmod 600 /srv/portfolioshowoff/server/.env
   ```

   Then clone the counter: `sudo git clone https://github.com/cnordenb/repo-kloc-counter /srv/repo-kloc-counter`.
   The release workflow never touches `.env`.
4. **Make the server a service.** Write `/etc/systemd/system/portfolioshowoff.service`:

   ```ini
   [Unit]
   Description=portfolioshowoff
   After=network-online.target
   Wants=network-online.target

   [Service]
   User=portfolio
   WorkingDirectory=/srv/portfolioshowoff
   Environment=HOST=127.0.0.1 PORT=3001
   ExecStart=<node> --experimental-strip-types --disable-warning=ExperimentalWarning --max-old-space-size=128 --env-file-if-exists=server/.env server/main.ts
   Restart=always
   RestartSec=2

   [Install]
   WantedBy=multi-user.target
   ```

   Then `sudo systemctl daemon-reload` and `sudo systemctl enable portfolioshowoff`. It starts with the first
   release, when the code is there. Port 3000 is the contact server's.
5. **Let the release restart it, and nothing else.** With `sudo visudo -f /etc/sudoers.d/portfolioshowoff`:

   ```
   portfolio ALL=(root) NOPASSWD: /usr/bin/systemctl restart portfolioshowoff
   ```

## Forgejo on the Pi

Forgejo keeps the repository and runs the release workflow; it pushes each commit on to GitHub, whose repository the
portfolio page and its readers still see. It listens on port 3002 of the home network and WireGuard only: neither
nginx nor the tunnel leads to it.

1. **Install the 32-bit build.** Take the newest version from forgejo.org/download; 17.0.2 here:

   ```
   cd ~
   V=17.0.2
   wget https://codeberg.org/forgejo/forgejo/releases/download/v$V/forgejo-$V-linux-arm-6
   wget https://codeberg.org/forgejo/forgejo/releases/download/v$V/forgejo-$V-linux-arm-6.sha256
   sha256sum -c forgejo-$V-linux-arm-6.sha256
   sudo install -m 755 forgejo-$V-linux-arm-6 /usr/local/bin/forgejo
   rm forgejo-$V-linux-arm-6
   sudo apt install git git-lfs
   ```

2. **Make its user, folders and database.**

   ```
   sudo adduser --system --shell /bin/bash --gecos 'Git Version Control' --group --disabled-password --home /home/git git
   sudo mkdir /var/lib/forgejo /etc/forgejo
   sudo chown git:git /var/lib/forgejo && sudo chmod 750 /var/lib/forgejo
   sudo chown root:git /etc/forgejo && sudo chmod 770 /etc/forgejo
   ```

   And its database, in PostgreSQL 17 from `apt`, which other programs on the Pi share. `createuser -P` asks for a
   password; keep it for step 5.

   ```
   sudo apt install postgresql
   sudo -u postgres createuser -P forgejo
   sudo -u postgres createdb -T template0 -E UTF8 -l C.UTF-8 -O forgejo forgejo
   ```

   Trim PostgreSQL for the Pi in `/etc/postgresql/17/main/conf.d/pi.conf`: `listen_addresses = 'localhost'`,
   `shared_buffers = 64MB`, `max_connections = 20`, `max_wal_size = 256MB`, one a line; then
   `sudo systemctl restart postgresql`. `localhost` keeps it off the network.

3. **Set it up before it first starts**, so that it does not take port 3000 and spends little memory. Write
   `/etc/forgejo/app.ini`, owned by `git`:

   ```ini
   [server]
   HTTP_PORT = 3002

   [indexer]
   ISSUE_INDEXER_TYPE = db

   [actions]
   ENABLED = true
   ```

   Then hand it to `git`, or the installer cannot save to it: `sudo chown git:git /etc/forgejo/app.ini &&
   sudo chmod 660 /etc/forgejo/app.ini`.
4. **Make it a service, held near 200 MB.**

   ```
   sudo wget -O /etc/systemd/system/forgejo.service https://codeberg.org/forgejo/forgejo/raw/branch/forgejo/contrib/systemd/forgejo.service
   sudo systemctl edit forgejo
   ```

   In the editor, between the comments, write `[Service]` and, under it, `Environment=GOMEMLIMIT=200MiB` and
   `Type=simple`. The service waits for Forgejo to say it is ready, which it does not until it is installed; without
   `Type=simple`, systemd stops it after 90 seconds as timed out. Then
   `sudo systemctl daemon-reload && sudo systemctl enable --now forgejo`. Above `[Service]`, write `[Unit]` and,
   under it, `Wants=postgresql.service` and `After=postgresql.service`, so that it starts after its database.
5. **Install it in the browser**, at `http://<pi-ip>:3002/`. If the browser times out while ping and SSH reach the
   Pi, its firewall drops the port: with `ufw`, `sudo ufw allow from <home-network>/24 to any port 3002 proto tcp`, and
   the same for WireGuard's `<wireguard-network>/24`. Database PostgreSQL, host `127.0.0.1:5432`, user and database `forgejo`,
   the password of step 2, SSL Disable; server domain `<pi-ip>`; HTTP port 3002; base URL
   `http://<pi-ip>:3002/`; Disable self-registration; an
   administrator account at the bottom; then Install Forgejo. Afterwards `sudo systemctl stop forgejo`,
   `sudo chmod 750 /etc/forgejo && sudo chmod 640 /etc/forgejo/app.ini`, and `sudo systemctl start forgejo`.
6. **Move the repository to it.** In Forgejo, + and New repository: `nordenbrink.fi`, private, empty. Under your
   picture, Settings, Applications, make a token with read and write on repositories. On the PC, in the project's
   folder, keep GitHub as `github` and make Forgejo `origin`:

   ```
   git remote rename origin github
   git remote add origin http://<pi-ip>:3002/<user>/nordenbrink.fi.git
   git push -u origin master
   ```

   The token is the password Git asks for; Windows keeps it.
7. **Pass every push on to GitHub.** On GitHub, a fine-grained token for `cnordenb/nordenbrink.fi` alone, with
   Contents and Workflows: Read and write; without Workflows, GitHub refuses any commit that changes
   `.github/workflows/`. In Forgejo, the repository's Settings, Repository, Mirror settings, Push mirror: the
   address `https://github.com/cnordenb/nordenbrink.fi.git`, the user `cnordenb`, the token as password, and Sync
   when commits are pushed. Synchronize now, and see the newest commit on GitHub. GitHub still runs
   `.github/workflows/checks.yml` on what it gets; Forgejo runs only `.forgejo/workflows/`.

## The runner on this PC

The runner is Forgejo Runner in WSL's Ubuntu on this PC, as the user you have there, with the label `pc:host`: the
release runs in Ubuntu itself, without Docker. It runs only while the PC is on, which it is whenever you push from
it; a push while it is off waits, and runs when the PC starts. In Ubuntu (`wsl` in a terminal):

1. **Install what the release needs.** Node.js 26 from nodejs.org, its `linux-x64` build unpacked into `/usr/local`,
   so that `node --version` says `v26`; then:

   ```
   sudo apt install git rsync jq curl
   cd /tmp && sudo env "PATH=$PATH" npx -y playwright@1.65.0 install-deps chromium
   ```

2. **Install Forgejo Runner.**

   ```
   RV=$(curl -s https://data.forgejo.org/api/v1/repos/forgejo/runner/releases/latest | jq -r .name | cut -c 2-)
   curl -L -o forgejo-runner https://code.forgejo.org/forgejo/runner/releases/download/v$RV/forgejo-runner-$RV-linux-amd64
   sudo install -m 755 forgejo-runner /usr/local/bin/forgejo-runner
   forgejo-runner generate-config > ~/runner-config.yml
   ```

3. **Register it.** In Forgejo, the repository's Settings, Actions, Runners, Create new runner. In
   `~/runner-config.yml`, under `server:` and `connections:`, write `url: http://<pi-ip>:3002/` and the UUID and token
   it shows; under `runner:` and `labels:`, only `- pc:host`.
4. **Give it a key to the Pi.** In Ubuntu, `ssh-keygen -t ed25519 -f ~/.ssh/pi -N ""`. Add the line of
   `~/.ssh/pi.pub` to `/home/portfolio/.ssh/authorized_keys` on the Pi, owned by `portfolio`, mode 600 in a folder of
   mode 700. Then write `~/.ssh/config` in Ubuntu:

   ```
   Host pi
     HostName <pi-ip>
     User portfolio
     IdentityFile ~/.ssh/pi
   ```

   and answer yes once to `ssh pi true`, which keeps the Pi's key.
5. **Start it with Windows.** In Task Scheduler, Create Task: run only when you are logged on, at log on, the program
   `wsl.exe` with the arguments `-d Ubuntu -- forgejo-runner daemon -c /home/<you>/runner-config.yml`. Run it once by
   hand: in Forgejo, Settings, Actions, Runners shows the runner as idle.

A job on the label `host` can do anything the runner's user can, which is why the runner is not on the Pi, why the
Pi's key opens only the user `portfolio`, and why Forgejo lets nobody else register.

## Backups on this PC

Forgejo writes all it holds, the repositories, its database and its settings, into one file each night, and this
PC fetches the files. The PC's own clone is a second copy of the code's history.

1. **On the Pi, each night at 03:30**, with `sudo crontab -e`, one line; it keeps the newest three:

   ```
   30 3 * * * mkdir -p /var/backups/forgejo && cd /var/lib/forgejo && sudo -u git /usr/local/bin/forgejo dump -c /etc/forgejo/app.ini -f /tmp/forgejo-$(date +\%F).zip && mv /tmp/forgejo-*.zip /var/backups/forgejo/ && chown -R <user>: /var/backups/forgejo && ls -t /var/backups/forgejo/*.zip | tail -n +4 | xargs -r rm
   ```

   `<user>` is your own user on the Pi.
2. **On the PC, each morning**, in Task Scheduler: the program `scp` with the arguments
   `-r <user>@<pi-ip>:/var/backups/forgejo C:\Backups\`, which needs an SSH key without a passphrase for that user.
3. **Once, by hand**, copy `/srv/portfolioshowoff/server/.env` from the Pi to the PC. It is never in Git and holds the
   keys; keep it out of synced folders.

## Go live

Until step 3 the old website is untouched and visitors see no change.

1. **Finish the code**: at least [the contact page](#the-contact-page-on-the-current-backend) and
   [the release workflow](#the-release-workflow). Push; the tests pass; the runner puts the commit on the Pi, and
   `curl -I http://127.0.0.1:3001/` there answers `200`. The rule check fails while the main folder holds more than
   8 files that Git keeps (Rule 14): no release goes live until it passes.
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
2. **A release.** Push a small commit: the repository's Actions tab in Forgejo shows `release` green, and the
   change is live a few minutes later.
3. **The logs.** `journalctl -u portfolioshowoff -e` for the server, `/var/log/nginx/error.log` for nginx.
4. **Back to the old website**, in a minute: `sudo cp ~/<site>.before /etc/nginx/sites-available/<site>`,
   `sudo nginx -t`, `sudo systemctl reload nginx`. The old folder and the contact backend were never changed.
5. **Back to an earlier commit**: `git revert` it on `master` and push; the runner puts the commit before it live.

## Open questions

1. **The requirement.** The draft under [The catalogue, refreshed once a day](#the-catalogue-refreshed-once-a-day)
   waits to be put into `REQUIREMENTS.md`, or worded otherwise.
2. **The Pi's Node.js.** The server's tests run on Node.js 22.23.0 in every release, but the server was never
   started on the Pi itself. The first release shows whether it does.
