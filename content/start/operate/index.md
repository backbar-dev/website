---
title: The crew log after an update
role: Operate
weight: 3
type: practical
intro: Check which version the crew can open and when the last backup succeeded.
---

## The live page

Once the operator has installed the reviewed update, use [the Backbar command line tools](https://github.com/backbar-dev/cli#getting-started) in the app repository. Replace `APP_HOST` with the host name and `APP_COMMIT` with the published app commit.

    backbar deploy wait --url https://APP_HOST/ --release APP_COMMIT --require-2xx

The public page must return a successful response and the expected `X-Release` header. A sign-in page cannot confirm the app version.

## The server’s record

In the server repository, use the configured administrator connection. Detailed checks need passwordless sudo for the read commands.

    backbar status

Check the deployed server commit. If you see **held commit** or **changes held**, leave the hold in place and report it to the operator.

In `backbar status --json`, compare the app’s `revision` and `pinned_digest` in the manifest with the app commit and digest the maker supplied. Keep the report private.

## The last good backup

Under **Backups as of**, check the inspection time. Compare **Latest run** with **Last success** for the whole job. Then check each expected copy’s last success and whether it was overdue at inspection.

If a copy is missing or overdue, or you cannot confirm a recent backup, ask the administrator to check before making changes.

## The next update

Keep the current image digest and a test record. Hold the release if the previous version cannot read and write the updated data.

After deployment, repeat the checks and reopen the record. If the app is unhealthy, check which version is running. Account for saves made during the update before restoring a backup.

## A move to another host

If the club moves Ferry log off Backbar, follow [the Gas instructions for moving the data](https://github.com/backbar-dev/gas/blob/main/docs/STANDALONE.md#bringing-the-data-from-the-platform). Pause edits. Compare the last crossing in the original database with the copy you plan to restore. If the note number or UTC time differs, stop and check the next snapshot.

After the move, open the note on the new host. Keep edits paused until you’ve checked the last save and who can read it. Resume work on the new host only.
