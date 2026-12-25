---
title: "A phone for alerts"
weight: 8
short: "Phone alerts"
caption: "The ntfy app on a phone"
intro: "The setup guide uses ntfy for phone alerts. Bring a phone to check that an alert reaches you."
ready: "The ntfy app is installed and allowed to send notifications."
questions: ["deadman_url"]
checks: ["ntfy-password"]
requirement: "Recommended"
---

## On the phone

Open the [ntfy app downloads](https://docs.ntfy.sh/subscribe/phone/) and choose Android or iOS. Install **ntfy**, open the app and allow notifications.

## The check outside the server

With an AWS profile, setup arranges the check. If you use an existing service, ask its operator for the ping address. The service raises an alarm when it stops hearing from your server. The phone app is one way to receive that alarm.

## During setup

If setup shows a QR code for alerts, scan it with ntfy. Keep the code and subscription address private. When setup sends a test alert, confirm only if you see it on your phone.

The test checks your phone. A separate alert can tell you when the sites are ready. You can also [check the sites without a phone](/start/infrastructure/domain/).

During a planned outage, check that the alarm arrives and clears when the server recovers.

## Cost

The ntfy app is free to download. Your monitoring service and mobile data plan may have separate charges.
