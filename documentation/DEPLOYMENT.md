# nordenbrink.fi: going live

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

This is the plan for putting the website at nordenbrink.fi. The service and its folders on the Pi keep the
project's former name, `portfolioshowoff`. Commands in angle brackets, such as `<user>`, are to
be filled in. Nothing here has been run on the Raspberry Pi yet: where a fact about it is not known, the step starts
by finding it out.

## Where things stand

| Part | State |
| --- | --- |
| nordenbrink.fi | Live since 2026-12-03: nginx on a Raspberry Pi with Linux, behind a Cloudflare Tunnel, sends every address to the server on `127.0.0.1:3001`, and what it answers 404 to the old folder, `/var/www/html`. |
| `cloudflared` | Runs as a service on the Pi. Not to be changed. |
| Contact form | Live and working at nordenbrink.fi/contact. Its backend, the contact server, stays: `/opt/contact-server/`, the service `contact-server`, on `127.0.0.1:3000`; nginx passes `/api/contact` on to it. Changed on 2026-12-03: the email address optional, and 3 messages a day. |
| Landing page, portfolio page, contact page | Live. |
| Commit graph | Done: the server reads it from GitHub at most once an hour. |
| Catalogue | Done: the server reads it from GitHub once a day. A project's lines are shared by language, and up to 3 languages with 5% or more are its tags. |
| Code graph | Done: the server reads it from the profile's repository at most once an hour. |
| Releases | Working: a push to `master` on Forgejo is tested on this PC and copied to the Pi. |
| The Pi | 32-bit (`armv7l`), 921 MiB of memory, 2.6 GB free, Node.js v22.23.0 in `/usr/local/bin/node`. Node.js 26 has no 32-bit build. |

## The target

```mermaid
flowchart LR
  visitor["Visitor"] --> cloudflare["Cloudflare"]
  cloudflare -- "tunnel" --> cloudflared["cloudflared"]
  cloudflared --> nginx["nginx"]
  nginx -- "/, /portfolio/, /api/ but /api/contact" --> node["the website's server, 127.0.0.1:3000"]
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
   FORGEJO_URL=http://127.0.0.1:3002
   FORGEJO_TOKEN=<a token of the account on Forgejo, with read access to user>
   ```

   `FORGEJO_URL` and `FORGEJO_TOKEN` give Overview Forgejo's commit graph; make the token in Forgejo under Settings,
   Applications. Without the token the graph shows only public repositories' activity.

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

1. **One total for a repository.** The server shares it out by GitHub's bytes per language, from
   `/repos/<account>/<repo>/languages`; a repository for which GitHub names no language shows 0.0 KLOC.
2. **Loaded as a file.** The server imports `src/count.js` from the folder `KLOC_COUNTER` names; the counter needs
   no `exports` and no release for that.
3. **The rate limit.** A count costs two requests to the API for each repository, the count and the languages; the
   files come from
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
the home network; reserve it in the router, so that it does not change.

1. **Put Node.js where the service can find it.** `node -p process.features.typescript` must say `strip`. Node.js
   installed with fnm has a path that lasts one login, such as `/run/user/1000/fnm_multishells/.../bin/node`, in a
   folder the user `portfolio` cannot read; so copy the program itself to `/usr/local/bin`:

   ```
   sudo install -m 755 "$(readlink -f "$(which node)")" /usr/local/bin/node
   /usr/local/bin/node --version
   ```

   It shows `v22.23.0`. After a new Node.js with fnm, run the same again.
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
   ExecStart=/usr/local/bin/node --experimental-strip-types --disable-warning=ExperimentalWarning --max-old-space-size=128 --env-file-if-exists=server/.env server/main.ts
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
   password; keep it for step 6.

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
4. **Make it a service, held near 200 MB.** Fetch systemd's description of the service, then add to it:

   ```
   sudo wget -O /etc/systemd/system/forgejo.service https://codeberg.org/forgejo/forgejo/raw/branch/forgejo/contrib/systemd/forgejo.service
   sudo systemctl edit forgejo
   ```

   An editor opens on a file of comments. Between the two comment lines near its top, write:

   ```ini
   [Unit]
   Wants=postgresql.service
   After=postgresql.service

   [Service]
   Environment=GOMEMLIMIT=200MiB
   Type=simple
   ```

   Save it (in nano Ctrl+O, Enter, Ctrl+X), then start it, now and at every boot:

   ```
   sudo systemctl daemon-reload && sudo systemctl enable --now forgejo
   systemctl status forgejo --no-pager
   ```

   The status says `active (running)`. `[Unit]` starts Forgejo after its database. `Type=simple` is needed because
   the service otherwise waits for Forgejo to say it is ready, which it does only once it is installed: without it,
   systemd stops Forgejo after 90 seconds with "Job for forgejo.service failed because a timeout was exceeded". If
   that message comes although the lines are there, `systemctl show forgejo -p Type` must say `Type=simple`; then
   `sudo systemctl restart forgejo`.
5. **Let the home network reach it.** On the PC, open `http://<pi-ip>:3002/`. If the browser waits and then says
   that the connection timed out, the Pi's firewall drops the port. With `ufw` (`sudo ufw status` says `active`):

   ```
   sudo ufw allow from <home-network>/24 to any port 3002 proto tcp
   sudo ufw allow from <wireguard-network>/24 to any port 3002 proto tcp
   ```

   `<home-network>` is the first three numbers of `<pi-ip>`, then 0. `<wireguard-network>` is found the same way
   from the address WireGuard gives the PC. The second line is for WireGuard. Reload the page: Forgejo's "Initial configuration" appears.
6. **Install it in the browser**, on that page:
   - **Database settings:** Database type PostgreSQL; Host `127.0.0.1:5432`; Username `forgejo`; Password, the one
     of step 2; Database name `forgejo`; SSL Disable; Schema empty.
   - **General settings:** leave the title, the paths and "User to run as" (`git`) as they are. Server domain
     `<pi-ip>`; SSH server port 22; HTTP listen port 3002; Base URL `http://<pi-ip>:3002/`, not `localhost`, or the
     addresses to clone from are wrong. Tick Disable self-registration.
   - **Administrator account settings**, folded at the bottom: your user name, email address and password.

   Install Forgejo. After a minute or two it shows your empty start page, logged in. "Failed to save configuration:
   open /etc/forgejo/app.ini: permission denied" means step 3's `chown` was left out: do it, and Install again.
   Then lock the settings, which only Forgejo needs to read from now on:

   ```
   sudo systemctl stop forgejo
   sudo chmod 750 /etc/forgejo && sudo chmod 640 /etc/forgejo/app.ini
   sudo systemctl start forgejo
   ```

7. **Move the repository to it.**
   1. **An empty repository.** In Forgejo, + at the top right, New repository: name `nordenbrink.fi`, tick Make
      repository private, and add nothing else: no README, licence or `.gitignore`. Create repository.
   2. **A token for Git on the PC.** Your picture at the top right, Settings, Applications, Generate new token: name
      `pc-git`, and under its permissions, repository: Read and write. Generate token, and copy it: it is shown once.
   3. **Point the PC's clone at it.** In the project's folder on the PC, GitHub stays as `github`, and Forgejo becomes
      `origin`:

      ```
      git remote rename origin github
      git remote add origin http://<pi-ip>:3002/<user>/nordenbrink.fi.git
      git push -u origin master
      ```

      Git asks to log in: your Forgejo user name, and the token as the password. Windows keeps it. The repository's
      page in Forgejo then shows the code.

   Forgejo keeps the repository bare, the way every Git server does, GitHub too: in
   `/var/lib/forgejo/data/forgejo-repositories/<user>/nordenbrink.fi.git`, readable by `git` only, holding Git's
   objects, not files to open. The files to work on are in the clone on the PC, as before. To read one on the Pi,
   use the repository's page, or in that folder `sudo -u git git show master:src/landing.ts`.
8. **Pass every push on to GitHub.**
   1. **A token on GitHub.** Your picture, Settings, Developer settings, Personal access tokens, Fine-grained tokens,
      Generate new token. Name `forgejo-mirror`; an expiration, written in your calendar, as the copying stops on
      that day. Repository access: Only select repositories, `cnordenb/nordenbrink.fi`. Under Permissions, Add
      permissions: type `contents` in its search and tick Contents, then `workflows` and tick Workflows; set both
      from Read-only to Read and write. Metadata comes by itself. Without Workflows, GitHub refuses every commit that
      changes `.github/workflows/`. Generate token, and copy it.
   2. **The push mirror in Forgejo.** The repository's Settings, Repository, Mirror settings, Push mirrors: Git
      remote repository URL `https://github.com/cnordenb/nordenbrink.fi.git`; Username `cnordenb`; Password, the
      token; tick Sync when commits are pushed; leave the interval. Add push mirror, then Synchronize now in its row.
      GitHub's list of commits shows the newest one.

   GitHub is now a copy: push to `origin` only. What is pushed to GitHub itself is overwritten at the next copy.
   GitHub still runs `.github/workflows/checks.yml` on what it gets; Forgejo runs only `.forgejo/workflows/`.

## The runner on this PC

The runner is Forgejo Runner in WSL's Ubuntu on this PC, as the user you have there, with the label `pc:host`: the
release runs in Ubuntu itself, without Docker. It runs only while the PC is on and you are logged in, which you are
whenever you push from it; a push while it is off waits, and runs when it starts.

You need: WSL with Ubuntu (`wsl -l -v` in PowerShell names it, e.g. `Ubuntu`), and your password in Ubuntu. If that
is forgotten, in PowerShell `wsl -d Ubuntu -u root`, then `passwd <you>` and `exit`. The steps are in Ubuntu: `wsl`
in a terminal, then `cd ~`.

1. **Install what the release needs**: the tools, Node.js 26 for 64-bit Linux in `/usr/local`, and the libraries
   Chromium needs.

   ```
   cd ~
   sudo apt update && sudo apt install git rsync jq curl
   V=$(curl -s https://nodejs.org/dist/index.json | jq -r '[.[] | select(.version | startswith("v26."))][0].version')
   curl -fsSLO https://nodejs.org/dist/$V/node-$V-linux-x64.tar.xz
   curl -fsSL https://nodejs.org/dist/$V/SHASUMS256.txt | grep " node-$V-linux-x64.tar.xz$" | sha256sum -c -
   sudo tar -xJf node-$V-linux-x64.tar.xz -C /usr/local --strip-components=1 --exclude='*.md' --exclude=LICENSE
   rm node-$V-linux-x64.tar.xz && hash -r && which node npx
   cd /tmp && sudo env "PATH=$PATH" npx -y playwright@1.65.0 install-deps chromium
   ```

   - The checksum line says `OK`, and `which` names `/usr/local/bin/node` and `/usr/local/bin/npx`.
   - "404 Not Found" from `apt`: its lists were old; `sudo apt update` was left out.
   - "UNC paths are not supported": `npx` was Windows' own, as Ubuntu had no Node.js yet.
2. **Install Forgejo Runner**, and write its settings into `~/runner-config.yml`:

   ```
   cd ~
   RV=$(curl -s https://data.forgejo.org/api/v1/repos/forgejo/runner/releases/latest | jq -r .name | cut -c 2-)
   curl -L -o forgejo-runner https://code.forgejo.org/forgejo/runner/releases/download/v$RV/forgejo-runner-$RV-linux-amd64
   sudo install -m 755 forgejo-runner /usr/local/bin/forgejo-runner
   forgejo-runner generate-config > ~/runner-config.yml
   ```

3. **Register it with Forgejo.**
   1. **Create it in Forgejo.** The repository's Settings, Actions, Runners, Create new runner, named `pc`. The page
      shows its UUID and its token, once.
   2. **Write them into the settings.** `vim ~/runner-config.yml`, or `nano`. Its last line is `  connections:`,
      under `server:`; everything above it there is comments. Under it, indented by 4 and 6 spaces:

      ```yaml
        connections:
          forgejo:
            url: http://<pi-ip>:3002/
            uuid: <the UUID>
            token: <the token>
      ```

   3. **Give it its label.** Further up, under `runner:`, the line `  labels: []` (in vim, `/^  labels:`) becomes:

      ```yaml
        labels: ["pc:host"]
      ```

      Two spaces in, as it was: at the start of the line it is no longer the runner's, and the runner starts with
      `labels: []` and takes no job. `grep -n "labels" ~/runner-config.yml | grep -v "#"` shows the line.
   4. **Try it.** `forgejo-runner daemon -c ~/runner-config.yml` says `with labels: [pc]`, `declared successfully`,
      and Forgejo's list of runners shows `pc` as Idle, with the label `pc`. "Missing env file .env" is harmless.
      Stop it with Ctrl+C.
4. **Give it a key to the Pi**, for the user `portfolio`, which alone may put the website there.
   1. **In Ubuntu**, a key without a passphrase, as no one is there to type it:

      ```
      ssh-keygen -t ed25519 -f ~/.ssh/pi -N ""
      cat ~/.ssh/pi.pub
      ```

      Copy the line it shows, which starts with `ssh-ed25519`.
   2. **On the Pi**, as your own user, put it in `portfolio`'s keys. `/home/portfolio` opens to `portfolio` only,
      hence `sudo -u portfolio`:

      ```
      sudo -u portfolio mkdir -p -m 700 /home/portfolio/.ssh
      echo '<the line>' | sudo -u portfolio tee -a /home/portfolio/.ssh/authorized_keys
      sudo -u portfolio chmod 600 /home/portfolio/.ssh/authorized_keys
      sudo ls -la /home/portfolio/.ssh
      ```

      The list shows `.ssh` as `drwx------` and `authorized_keys` as `-rw-------`, both of `portfolio`.
   3. **In Ubuntu**, name the Pi `pi`, in `~/.ssh/config`:

      ```
      Host pi
        HostName <pi-ip>
        User portfolio
        IdentityFile ~/.ssh/pi
      ```

      Then `ssh pi true`, and yes once, which keeps the Pi's key. It ends without a word and without a password.
5. **Start it with Windows**, in Task Scheduler (Start, `Task Scheduler`), Action, Create Task…:
   - **General:** Name `Forgejo Runner`. Run only when user is logged on. Run with highest privileges unticked.
     Configure for: Windows 10, or 11.
   - **Triggers:** New…, Begin the task At log on, Specific user, you. OK.
   - **Actions:** New…, Start a program. Program/script `wsl.exe`. Add arguments
     `-d Ubuntu -- forgejo-runner daemon -c /home/<you>/runner-config.yml`, with the name `wsl -l -v` gave after
     `-d`. OK.
   - **Conditions:** untick Start the task only if the computer is on AC power.
   - **Settings:** untick Stop the task if it runs longer than 3 days.

   OK. Then run it once: in the left pane Task Scheduler Library (the summary's list does nothing on a right-click),
   right-click `Forgejo Runner`, Run; or in PowerShell `schtasks /run /tn "Forgejo Runner"`. A window opens with
   the runner's lines: minimise it, as closing it stops the runner. Forgejo's list shows the runner as Idle, with
   the label `pc`, and as Active while it runs a release, which the repository's Actions tab shows step by step.

A job on the label `host` can do anything the runner's user can, which is why the runner is not on the Pi, why the
Pi's key opens only the user `portfolio`, and why Forgejo lets nobody else register.

## Backups on this PC

Forgejo writes all it holds, the repositories, its database and its settings, into one zip each night, and this PC
fetches the zips. The PC's own clone is a second copy of the code's history.

1. **On the Pi, a backup each night at 03:30.** `<user>` is your own user on the Pi.
   1. **Make one by hand**, to see that it works:

      ```
      sudo bash -c 'mkdir -p /var/backups/forgejo && cd /var/lib/forgejo && sudo -u git /usr/local/bin/forgejo dump -c /etc/forgejo/app.ini --tempdir /var/lib/forgejo -f /var/lib/forgejo/forgejo-$(date +%F).zip && mv /var/lib/forgejo/forgejo-*.zip /var/backups/forgejo/ && chown -R <user>: /var/backups/forgejo'
      ls -lh /var/backups/forgejo
      ```

      Its last line says `Finished dumping in file`, and the list shows one `forgejo-<date>.zip`, a few MB, of
      `<user>`.
   2. **Schedule it.** `sudo crontab -e`; the first time it asks for an editor: 1 for nano, 2 for vim. At the end of
      the file, under `# m h  dom mon dow   command`, paste the line below as one line (in vim first `:set paste`,
      then `G`, `o`, paste, Esc, `:wq`; in nano Ctrl+O, Enter, Ctrl+X). It says `installing new crontab`, and
      `sudo crontab -l` shows the line last.

      ```
      30 3 * * * mkdir -p /var/backups/forgejo && cd /var/lib/forgejo && sudo -u git /usr/local/bin/forgejo dump -c /etc/forgejo/app.ini --tempdir /var/lib/forgejo -f /var/lib/forgejo/forgejo-$(date +\%F).zip && mv /var/lib/forgejo/forgejo-*.zip /var/backups/forgejo/ && chown -R <user>: /var/backups/forgejo && ls -t /var/backups/forgejo/*.zip | tail -n +4 | xargs -r rm
      ```

      `30 3 * * *` is 03:30 each day; the line belongs to cron, not the shell, where it says "30: command not
      found". In cron a bare `%` ends the command, hence `\%`. It keeps the newest three zips, and makes them on the
      card, not in `/tmp`, which Debian 13 may keep in memory.
2. **On the PC, a copy each morning.** In PowerShell.
   1. **A key for it alone.** The Pi takes keys only, no passwords ("Permission denied (publickey)"), and the copy
      runs with no one to type a passphrase:

      ```
      ssh-keygen -t ed25519 -f $env:USERPROFILE\.ssh\pi-backup -C "backup copy"
      type $env:USERPROFILE\.ssh\pi-backup.pub
      ```

      Enter twice for no passphrase, and copy the line it shows. Keep the key out of synced folders such as OneDrive:
      it opens the Pi to whoever has it.
   2. **On the Pi**, as `<user>`:

      ```
      mkdir -p -m 700 ~/.ssh
      echo '<the line>' >> ~/.ssh/authorized_keys
      chmod 600 ~/.ssh/authorized_keys
      ```

   3. **Try it**, in PowerShell. The first line ends without a word; the last lists the zip.

      ```
      ssh -o BatchMode=yes -i $env:USERPROFILE\.ssh\pi-backup <user>@<pi-ip> true
      mkdir C:\Backups
      scp -B -i $env:USERPROFILE\.ssh\pi-backup -r <user>@<pi-ip>:/var/backups/forgejo C:\Backups\
      dir C:\Backups\forgejo
      ```

   4. **Schedule it**, in Task Scheduler, Action, Create Task…:
      - **General:** Name `Forgejo backup copy`. Run only when user is logged on.
      - **Triggers:** New…, Begin the task On a schedule, Daily, 08:00. OK.
      - **Actions:** New…, Start a program. Program/script `C:\Windows\System32\OpenSSH\scp.exe`. Add arguments
        `-B -i C:\Users\<you>\.ssh\pi-backup -r <user>@<pi-ip>:/var/backups/forgejo C:\Backups\`. OK.
      - **Conditions:** untick Start the task only if the computer is on AC power.
      - **Settings:** tick Run task as soon as possible after a scheduled start is missed, for mornings the PC was
        off.

      OK. Run it once from Task Scheduler Library, as the runner: Last Run Result then says
      `The operation completed successfully. (0x0)`. To change it later, double-click it there, and Edit… on its tab.

   The PC keeps every zip it fetched, as `scp` deletes nothing: a few MB a day. Clear `C:\Backups\forgejo` now and
   then.
3. **Once, by hand, the server's keys.** `/srv/portfolioshowoff/server/.env` is never in Git, and a release never
   touches it. Copy it to the PC beside the backups, and keep it out of synced folders. On the Pi, a copy you may
   read:

   ```
   sudo install -m 600 -o <user> /srv/portfolioshowoff/server/.env ~/portfolioshowoff.env
   ```

   On the PC, in PowerShell, fetch it; then remove the copy on the Pi with `rm ~/portfolioshowoff.env`:

   ```
   scp -i $env:USERPROFILE\.ssh\pi-backup <user>@<pi-ip>:portfolioshowoff.env C:\Backups\
   ```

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
