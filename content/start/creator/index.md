---
title: "Create an app or a website"
description: "For the creator: an app or a website, built and tested on your own computer before any server is involved."
weight: 3
---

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
