---
title: "An Ubuntu server"
weight: 4
short: "Ubuntu server"
caption: "A new server or a Hetzner account"
intro: "Choose where the server and its backups can be kept before you pay for a server."
ready: "You have the address and initial login, or a Hetzner project for automatic setup."
questions: ["server","ip","login_account","root_login","root_key_file","host_key_fingerprint","location","type","hetzner_token_file","australian_health_rules","health_hosting_confirmed","health_rules_checked"]
checks: ["inventory"]
requirement: "Required"
---

## Location and disk

For **health** information, ask your privacy officer or adviser where the data and backups may be kept. Rent a server with its disk encrypted at rest and choose `existing`.

If Australian health-record rules apply, choose an Australian server and a supported [AWS region](/start/infrastructure/aws/).

For every health installation, copy `scaffold/docs/templates/hosting-jurisdiction-record.md` into `compliance/` in your server folder. Record both locations and the disk encryption there before setup.

## If you rent the server yourself

Choose a fresh **Ubuntu 24.04 LTS** server with a public IPv4 address and at least 1 GB of memory. Check how much your apps need.

Keep the IP address and initial account name. Have the password or SSH key file ready. Look for the host key fingerprint on the provider’s page or in the first boot log. If unavailable, leave it blank. Setup may ask you to compare it before using a password.

An account other than `root`, such as `ubuntu`, needs administrator rights. **Setup deletes that account and its files** after confirming the new administrator can sign in. Save your work elsewhere first.

If a program or rule blocks removal, ask the administrator for help. Keep the original name in your answers when resuming.

## Automatic setup for public or personal data

Start with [Hetzner’s registration guide](https://docs.hetzner.com/general/billing-and-account-management/account-getting-started/). In your [Hetzner Cloud project](https://console.hetzner.com/), open **Security**, then [API tokens](https://docs.hetzner.com/cloud/api/getting-started/generating-api-token/). Keep the token in a private file. Setup asks for its location.

Choose `hetzner` during setup, then choose the location and size. Backbar places the order.

## Cost

Check [the price](https://www.hetzner.com/cloud/) for the size, region and public address. [Hetzner charges by the hour](https://docs.hetzner.com/cloud/billing/faq/) up to a monthly limit. Switching the server off doesn’t stop the charges.
