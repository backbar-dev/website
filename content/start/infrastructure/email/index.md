---
title: "An email address you can open"
weight: 7
short: "Email"
caption: "An inbox and a service to send mail"
intro: "Use an inbox you can open before the new server is running."
ready: "You can read mail at the chosen address and know who will set up sending."
questions: ["owner_email","smtp_host","email_from"]
checks: ["email","gateway-keys"]
requirement: "Required"
---

## The first administrator

Open the mailbox now. If the address forwards to another mailbox, send a message to it and check where it arrives. Keep the exact address for setup.

The person who uses that address will be the first administrator. Setup may also use it for Git commits if the repository has no email address set.

## How the server sends mail

For **Amazon SES**, provide the AWS profile used for backups and leave the SMTP server blank. Setup uses the same region for both. During step 9 of `SETTING-UP.md`, check your inbox. If Amazon sends a verification link, open it within 24 hours. [While sending is limited](https://docs.aws.amazon.com/ses/latest/dg/request-production-access.html), use a verified address in that region.

For **another mail service**, enter its SMTP hostname. This is required without an AWS profile. Check the service accepts mail on port 587. Setup asks for the username and password during the first run. Check whether your provider accepts `auth@` followed by your domain as the sender.

## Check the message

Follow step 10 of `SETTING-UP.md` to restart the server and run the final check. Once it passes, open the administration page using your domain. Request a sign-in code and check that it arrives and works. The earlier Amazon message only confirms your address.

## Cost

You can use an existing inbox. Your sending service may charge for outgoing mail. Check [SES pricing](https://aws.amazon.com/ses/pricing/) or your provider’s plan.
