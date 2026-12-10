---
title: "Establish a server"
description: "For the infrastructure administrator: one hardened server, with its sign-in gateway, its backups and its evidence."
weight: 1
---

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
