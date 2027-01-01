---
title: What happens when something goes wrong?
type: recovery
intro: We broke an app, tried an update that asked for more access and rebuilt a server from backup. Here’s what happened in three separate tests.
trials:
  - title: An update broke the public page
    scene: rollback
    result: 449 of 449 saves preserved
    detail: The new version took traffic, then its public page stopped working. Backbar switched back to the previous version automatically. Visitors saw errors for 47.4 seconds. We checked the database afterwards. Every save the app had accepted appeared exactly once. Backbar checks a new version while it goes live. If a version fails later, Backbar sends an alert, and a person decides.
    date: "30 December 2026"
    sources: "[Rollback trial, case B](https://github.com/backbar-dev/machine/actions/runs/52692017586). Case B finished before the wider run was cancelled."
  - title: One app asked for more access
    scene: hold
    result: |-
      1 update held
      1 update installed
    detail: Two apps had updates in the same push. One asked for access the administrator hadn’t granted. Backbar left that app running unchanged, installed the other update and sent one alert.
    date: "31 December 2026"
    sources: "[Two-app trial](https://github.com/backbar-dev/machine/actions/runs/52874866621) · [What changed in Machine](https://github.com/backbar-dev/machine/pull/319). This test used the fix released after RC3."
  - title: A replacement server started from backup
    scene: replacement
    result: 3,077 records restored
    detail: After upgrading from RC2 to RC3, we rebuilt a virtual server. The replacement restored every record across three apps in 37 minutes. The same authenticator worked again. We simulated AWS, DNS and email.
    date: "31 December 2026"
    sources: "[Rebuild results](https://github.com/backbar-dev/theatre/releases/tag/v1.0.0-rc.3) · [Replacement run](https://github.com/backbar-dev/machine/actions/runs/52851903356/job/163662892939)"
---
