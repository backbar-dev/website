---
title: "Configure the organisation"
description: "For the systems administrator: the organisation's domains, brand, roles and rules, set once for every app and site."
weight: 2
---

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
