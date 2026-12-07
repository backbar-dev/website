# Strings awaiting the owner's approval

Every user-facing string this repository adds to the Block template is listed below, exactly as it appears. All of them are drafts until the owner says yes. They follow the writing-voice norms (Australian English, full sentences, a named subject in each sentence, conditions before remedies).

Names that are placeholders until the Backbar migration: the site is served at `backbar.example.invalid` in place of backbar.run, and Monitor at `monitor.example.invalid`, and the agent instructions name the templates by product name (Vapour, Machine, Gas, Block) because their public addresses do not exist yet.

Status: **draft, not approved.**

## Site settings

- `hugo.toml` description: Backbar runs an organisation's websites and apps on one small, hardened server, set up and run with an AI agent.

## Section reasons (site.yaml)

- `start`: The three ways to start with Backbar, published for anyone who might set up a server, an organisation or an app.
- `explore`: The demonstration, the measured performance and the assurance evidence, published so that anyone can judge the platform before starting.
- `operate`: General guidance on running a Backbar server, with nothing specific to any one server.
- `reference`: A public list of Backbar's components and where each one's reference lives.

## `content/_index.md`

- Title: Backbar
- Description: Backbar runs an organisation's websites and apps on one small, hardened server, set up and run with an AI agent.

Body:

````markdown
{{< live-strip >}}

## The four steps

Each step has its own guide, and each guide starts with instructions to paste
into an AI agent. The agent does the mechanical work and stops for you at
every decision that needs a person.

{{< verbs >}}

## The evidence

Every figure on this site is measured on the server that runs it. A figure
that nothing measures yet is shown as not yet measured.

- [The demonstration](/explore/demo/) lists each app with its brief, its source and its verification.
- [Performance](/explore/performance/) shows what the server uses, measured as it runs.
- [Assurance](/explore/assurance/) lists each check run against the server, with its date and every result.
````

## `content/explore/_index.md`

- Title: Explore
- Description: The demonstration, the server's measured performance and the checks run against it.

Body:

````markdown
Everything in this section is measured on the server that runs this site, or
is shown as not yet available.

- [The demonstration](demo/) lists each app with its brief, its source and its verification.
- [Performance](performance/) shows what the server uses, measured as it runs.
- [Assurance](assurance/) lists each check run against the server, with its date and every result.
````

## `content/explore/assurance/index.md`

- Title: Assurance
- Description: Each check run against the server, with its target, its date and every result.

Body:

````markdown
Each check below ran against a named target at a recorded time. The checks
are kept apart, each with its own results, and are never added into a single
score. An accepted exception is listed with the result the check found and
the section of the register that accepts it.

- [Monitor's assurance page](/monitor/assurance/) lists every check with its provenance and its earlier runs.

{{< live-strip >}}
````

## `content/explore/demo/index.md`

- Title: The demonstration
- Description: Each app on the demonstration server, with its brief, its source and its verification.

Body:

````markdown
The demonstration will run a fictional sailing club's apps on this server,
built with Backbar's own templates. It is not available yet.

Each app below carries four links. A link that is not live yet is shown as
not yet available.

<table class="bb-catalogue">
  <thead><tr><th scope="col">App</th><th scope="col">Explore</th><th scope="col">Brief</th><th scope="col">Source</th><th scope="col">Verification</th></tr></thead>
  <tbody>
    <tr><th scope="row">Monitor, the server's operational and security evidence</th><td><a href="/monitor/">Open Monitor</a></td><td class="bb-unavailable">Not yet available</td><td class="bb-unavailable">Not yet available</td><td class="bb-unavailable">Not yet available</td></tr>
  </tbody>
</table>
````

## `content/explore/performance/index.md`

- Title: Performance
- Description: What the server uses, measured as it runs, and the benchmarks still to come.

Body:

````markdown
Monitor publishes the server's memory, CPU, load, disk and containers, each
measured on the server every 30 seconds, with the time it was measured.

- [Monitor's resources page](/monitor/resources/) shows the last hour, day and week.
- [Monitor's apps page](/monitor/services/) shows the memory each app's containers use.

{{< live-strip >}}

## Benchmarks

The load and deployment benchmarks have not run yet, so this page shows no
benchmark figure. Each benchmark will be published with its method, its date
and the release it measured.
````

## `content/operate/_index.md`

- Title: Operate
- Description: Keeping the server current, reading its evidence and restoring it from backup.

Body:

````markdown
This guide is being written. Until it is published, the scaffold's own
documentation is the reference for each task below.

- Deploying a change: the scaffold's release tree guide (docs/15-release-tree.md) and its guide to working on a server (docs/16-working-on-a-server.md).
- Checking the server against the platform's expectations: the conformance check, described in the auditing guide (docs/06-auditing.md).
- Restoring the server from its backups: the recovery guide (docs/09-recovery.md).
- Responding to an incident: the incident guide (docs/11-incident-response.md).
- Reading the server's evidence: [Monitor](/monitor/).
````

## `content/reference/_index.md`

- Title: Reference
- Description: Backbar's components, and where each one's reference will be published.

Body:

````markdown
Each component's reference will be published here when its repository
becomes public.

<table class="bb-catalogue">
  <thead><tr><th scope="col">Component</th><th scope="col">What it is</th><th scope="col">Reference</th></tr></thead>
  <tbody>
    <tr><th scope="row">Machine</th><td>The server scaffold: hardening, Docker, the Caddy proxy, backups and audits</td><td class="bb-unavailable">Not yet available</td></tr>
    <tr><th scope="row">Vapour</th><td>The server template: one repository for each server</td><td class="bb-unavailable">Not yet available</td></tr>
    <tr><th scope="row">Interlock</th><td>The sign-in gateway</td><td class="bb-unavailable">Not yet available</td></tr>
    <tr><th scope="row">Circuit</th><td>The app kit, the Go library each app is built on</td><td class="bb-unavailable">Not yet available</td></tr>
    <tr><th scope="row">Gas</th><td>The app template</td><td class="bb-unavailable">Not yet available</td></tr>
    <tr><th scope="row">Block</th><td>The website template</td><td class="bb-unavailable">Not yet available</td></tr>
    <tr><th scope="row">Label</th><td>The brand packs</td><td class="bb-unavailable">Not yet available</td></tr>
    <tr><th scope="row">Induction</th><td>The command-line tool for agents and people, which is planned</td><td class="bb-unavailable">Not yet available</td></tr>
    <tr><th scope="row">Monitor</th><td>The server's operational and security evidence</td><td><a href="/monitor/method/">How Monitor measures</a></td></tr>
  </tbody>
</table>
````

## `content/start/_index.md`

- Title: Start
- Description: The three ways to start: establish a server, configure an organisation, or create an app or a website.

Body:

````markdown
Each guide below starts with instructions to paste into an AI agent, such as
Claude Code, opened in an empty folder on your own computer. One person can
follow all three guides; in a larger organisation, each one belongs to a
different role.

- [Establish a server](infrastructure/) is for the infrastructure administrator.
- [Configure the organisation](organisation/) is for the systems administrator.
- [Create an app or a website](creator/) is for the creator.
````

## `content/start/creator/index.md`

- Title: Create an app or a website
- Description: For the creator: an app or a website, built and tested on your own computer before any server is involved.

Body:

````markdown
You can build and test an app or a website on your own computer. A server is
needed only when it is ready to publish.

## An app

Gas, the app template, gives an app sign-in through the gateway, its own
database and the platform's checks already passing.

{{< agent-instructions id="create-app" label="Instructions for your agent: an app" >}}
Build me a new web app with Gas, Backbar's app template, following its own rules.

1. Take a fresh copy of the Gas template and run scripts/init.sh --offline in it.
2. Read AGENTS.md and docs/DECISIONS.md before writing any page. Go through the seven decisions with me one at a time, and record my answers.
3. Ask me what the app is for and who uses it, then propose each page and who may open it. Wait for my answer before writing it.
4. Run the app with make run, and show me each page as you finish it.
5. Before you tell me a change is done, run make generate and make ci, and tell me anything make ci skipped.

Never make a page public, add an outside service or store information about people without asking me first.
{{< /agent-instructions >}}

## A website

Block, the website template, builds a site from Markdown, keeps each section
to the readers it is meant for, and loads nothing from another site.

{{< agent-instructions id="create-site" label="Instructions for your agent: a website" >}}
Build me a new website with Block, Backbar's website template, following its own rules.

1. Take a fresh copy of the Block template and run scripts/init.sh in it.
2. Read AGENTS.md and docs/DECISIONS.md before writing any page, and go through the decisions with me one at a time.
3. Before creating each section, ask me who reads it, as AGENTS.md sets out, and record my answer in site.yaml.
4. Preview the site with make serve, and run make check before you tell me a change is done.

Never make a section public, or put anyone's name or contact details on a page, without asking me first.
{{< /agent-instructions >}}

## When it is ready

When the app or the site is ready, the systems administrator adds it to the
server. Each template's docs/DEPLOYING.md says what to send them.
````

## `content/start/infrastructure/index.md`

- Title: Establish a server
- Description: For the infrastructure administrator: one hardened server, with its sign-in gateway, its backups and its evidence.

Body:

````markdown
You end with one hardened Ubuntu server that serves your organisation's
sites and apps behind its own sign-in gateway, backs itself up off the
server and records its own evidence.

{{< agent-instructions id="establish" >}}
Set up a Backbar server for me, following the platform's own instructions.

1. Create a private server repository from Vapour, the server template, with Machine, the scaffold, as its submodule. Read its README and CLAUDE.md, and the scaffold's docs, before changing anything.
2. Run bash scripts/setup.sh and work through its checklist in order.
3. Stop and ask me before each step the checklist marks as needing a person: commit signing, the encryption keys, the data class and hosting region, buying the server, the domain and its DNS, and the accounts for backups and email.
4. Never put a password, token or key in a command line, a commit or a message to me. Use the repository's secret scripts, which never print a value.
5. When the server is serving, run the post-provision smoke test and show me its result.

If a step does not complete, show me what happened and the remedy the scaffold's docs give, and wait for me before trying anything else.
{{< /agent-instructions >}}

## What you need

- A GitHub organisation to hold the server's repository.
- A small virtual server running Ubuntu 24.04. The reference servers have 2 GB of memory.
- A domain whose DNS records you can change.
- Storage for off-server backups and a service that sends sign-in email. The reference setup uses AWS for both.

## Decisions that stay with you

- The data class and hosting region are chosen before the server is bought. A server that will hold identifiable health information needs its region and disk encryption chosen at purchase, because neither can be changed later.
- The release signing key stays on your computer. The agent can prepare a release, but only you can sign it.
````

## `content/start/organisation/index.md`

- Title: Configure the organisation
- Description: For the systems administrator: the organisation's domains, brand, roles and rules, set once for every app and site.

Body:

````markdown
Configuring the organisation once means that each new app and site starts
with the right domain, brand, sign-in rules and data rules.

The organisation profile, one file that will hold all of these settings, is
planned. Until it exists, the instructions below configure each setting where
it lives today.

{{< agent-instructions id="configure" >}}
Configure my organisation on our Backbar server, following the platform's own instructions.

1. Read the server repository's README and CLAUDE.md, and the scaffold's guide to the sign-in gateway (docs/07-auth.md), before changing anything.
2. Ask me for the organisation's name, its domains, and the email domains whose people may sign in. Do not guess any of them.
3. Ask me whether the organisation has its own brand pack. If it has, ask for the pack's name, repository and release; if it has not, use the neutral pack.
4. Ask me who should hold each app's administrator role. Suggest named people only, never a whole email domain.
5. Make each change where the scaffold's docs say it belongs: settings in the server repository, as commits that I sign, and roles on the gateway's administration pages, which I open myself.

Never grant a role, open a page to the organisation's network or add an outside service without asking me first.
{{< /agent-instructions >}}

## What you need

- A server that has been established, with its repository and its sign-in gateway.
- The names of the people who will administer each app.

## Decisions that stay with you

- Who holds each role is decided on the gateway's administration pages, and never inside an app.
- Whether the organisation's network may open pages without sign-in is hard to undo, because anyone on that network can then read those pages.
````

## `layouts/_shortcodes/live-strip.html`

- The server this site runs on
- Your browser has not loaded the live figures.
- Monitor
- shows the same figures on its own pages.
- Memory available
- Not yet measured
- CPU busy, all cores
- Load per core
- Containers running
- Requests per second
- Response time, 95th percentile
- Checks run against the server
- Each check's latest run is listed here with its date and its results, once your browser has loaded them from Monitor.
- Monitor's overview
- The last hour, day and week
- Every check, with its provenance

## `layouts/_shortcodes/verbs.html`

- Establish
- For the infrastructure administrator
- Set up the server, with its sign-in gateway, its backups and its evidence.
- Configure
- For the systems administrator
- Set the organisation's domains, brand, roles and rules once, for every app and site.
- Create
- For the creator
- Build an app or a website on your own computer, with no server needed until it is ready.
- Operate
- For whoever runs the server
- Keep the server current, read its evidence and restore it from backup.

## `layouts/_shortcodes/agent-instructions.html`

- Copy the instructions
- Default label: Instructions for your agent

## `assets/js/backbar.js` (the live strip and the copy buttons)

`…` marks a value filled in at run time.

Status line of the strip:

- Loading the latest figures from Monitor.
- Measured … ago, at … UTC.
- These figures are out of date. Monitor last received them … ago, at … UTC.
- Monitor has no evidence to show at the moment, so no figures are shown.
- Monitor could not be reached, so no figures are shown. If this lasts, Monitor may be stopped; this page works without it.

Values in the cells, when there is no figure:

- Not yet measured
- Not published
- Unavailable

Ages: less than a minute ago · 1 minute ago · … minutes ago · 1 hour ago · … hours ago · … days ago. The memory cell reads "… GiB of … GiB" (or MiB).

Check cards (one per check, each with the same six cells):

- States: Current · Out of date · Not yet checked
- After the state: "Completed … ago." or "No run yet."
- Cells: Pass · Fail · Error · Not checked · Not applicable · Accepted exception, with "–" for a check that has not run
- Monitor has no check results to show at the moment.
- The check results could not be loaded from Monitor.

Copy buttons:

- The instructions have been copied. Paste them into your agent.
- The instructions could not be copied. Select the text and copy it instead.

## `e2e/` (test output only, not shown to readers)

The end-to-end script's messages are for developers and are not listed.
