---
title: "A second way to sign in"
weight: 9
short: "Second sign-in step"
caption: "An authenticator app for first sign-in"
intro: "The first administrator signs in by email, enters a setup code and scans a QR code with an authenticator app."
ready: "You can open the administrator’s inbox and have an authenticator app ready."
questions: []
checks: []
requirement: "Required"
---

## Before you start

Open the authenticator app you already use. If you need one, [Google Authenticator](https://support.google.com/accounts/answer/1066447?hl=en) is one example.

## Preview the setup

For a new repository, have your [AWS profile](/start/infrastructure/aws/) ready. In your [server folder](/start/infrastructure/github/), follow `SETTING-UP.md` through step 5, including the code owner and commit signing. In step 6, run these commands separately.

```
scripts/new-server init
scripts/new-server run --dry-run
```

The first command saves your answers. The dry run checks them without buying anything. Review `ansible/inventory.yml` and resolve any warnings.

## Start the first run

Continue in `SETTING-UP.md`.

- Use the command for your computer in **step 7**. Keep a Linux desktop or laptop awake on every run, including when you resume.
- In **step 8**, save the recovery key in your password manager before confirming.
- During **step 9**, add any manual [DNS records](/start/infrastructure/domain/). If you chose Amazon SES, check your inbox for [email verification](/start/infrastructure/email/) while setup runs.

If setup shows a QR code for [phone alerts](/start/infrastructure/alerts/), scan it with ntfy.

## At the first sign-in

When all sites are ready, follow **Finish** in step 10. Restart the server and run the final check. After it passes, open the administration page.

1. Sign in with your email address and the code sent to your inbox.
2. Enter the setup code when the page asks for it.
3. Scan the QR code on that page with your authenticator app.

Follow [Check the first sign-in](https://github.com/backbar-dev/theatre/blob/main/RUNBOOK.md#check-the-first-sign-in) in your server’s `RUNBOOK.md` to remove the used setup code. Use **Give access** to give yourself the **User** role in **Sign-in check**, then open `/signed-in` on your domain.

If the page later offers to save a passkey, follow the instructions on your device.

## Cost

You can use a free authenticator app on a device you own.
