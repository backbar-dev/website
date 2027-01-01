---
title: Recovery trials
type: recovery
intro: We tested a broken update, a change in access and a server rebuild.
trials:
  - title: An update broke the public page
    scene: rollback
    result: All 449 accepted saves survived
    detail: Visitors saw errors for 47.4 seconds. Of 451 save attempts, the app accepted 449. After recovery, each accepted save appeared exactly once.
    replay:
      - at: 0
        mark: "0:00"
        state: before
        title: The update arrives
        text: The old version still serves visitors while Backbar prepares the new one.
      - at: 21998
        mark: "0:22"
        state: switch
        title: The switch begins
        text: Backbar starts sending visitors to the new version. Its public page stops working.
      - at: 38664
        mark: "0:39"
        state: check
        title: The page fails its check
        text: Backbar checks the page a visitor would open. The page returns an error.
      - at: 67604
        mark: "1:08"
        state: return
        title: Backbar switches back
        text: The server automatically directs visitors back to the old version.
      - at: 76994
        mark: "1:17"
        state: restored
        title: The old version is back
        text: The page works again. We later found every accepted save in the app.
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
