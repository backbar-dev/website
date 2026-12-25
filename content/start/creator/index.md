---
title: A shared log for the ferry crew
role: Create
weight: 2
type: practical
intro: Make a working copy of Ferry log on your computer. Change the welcome message so the next crew knows what to record.
follow: /start/operate
---

## A local copy

You’ll need Git, Go and Make. [Gas](https://github.com/backbar-dev/gas) supplies the starting files. The download needs an internet connection. The `--offline` option skips GitHub setup. Go may still download tools and packages.

In a terminal, start in the folder where you keep your projects.

    git clone --depth 1 https://github.com/backbar-dev/gas.git ferry-log
    cd ferry-log
    BASE=$(git rev-parse HEAD)
    scripts/init.sh --offline

Use fictional details for the trial.

- Enter `ferry-log` as the name and **Ferry log** as the title.
- Press Enter to accept `github.com/example-owner/ferry-log`. Choose `none` for the data class.
- Enter **Alex Bay**, `alex@example.org` and **Bay Ferry Club**.
- Enter `Australia/Melbourne` for the time zone and `own` for the design.

Check the summary and type `y` to continue. When the tests pass, check the setup against the starter in the same terminal.

    go run github.com/backbar-dev/circuit/cmd/kitcompat -base "$BASE" .

If the check stops, follow **Changing the data an app stores** in `docs/RECIPES.md`. When it passes, review the changed files and commit the setup locally.

## The first change

Read `AGENTS.md`. Save the setup commit as the starting point for your first change.

    BASE=$(git rev-parse HEAD)

In `internal/web/templates/home.html` replace the text that starts “Replace this page” with “Record the crossing for the next crew.” Keep the paragraph tags. Then start the app.

    make run

Open `http://127.0.0.1:8080/` in your browser. You should see **Ferry log** and the sentence you wrote. Now [try the two crew roles](/start/organisation/). To see another edit, stop the app with **Ctrl+C**, run `make run` again and refresh the page.

## A container for the club

Stop the app and run `make test`. With Docker running, use `make image` to build a local image called `ferry-log`. The trial uses a placeholder registry address. Keep it and the trial data on your computer.

For a real installation, follow **Deploying** in the new `README.md`. Set up a fresh copy for your repository. Bring across the features, tests and design decisions you want to keep. Check the data class with the club before recording anything about real people.

Once the build on `main` has published the image, follow `docs/DEPLOYING.md`. Give the operator the reviewed `backbar.yaml`, the full image reference with its digest, the commit, the app address, the setting names and the roles. Keep passwords and keys out of the handover.

## Other starting points

**An existing app.** You can keep a container written in another language. Use [Machine’s app guide](https://github.com/backbar-dev/machine/blob/main/docs/04-server-repo.md) if it supplies `backbar.yaml`. For an image on its own, [prepare a handover file](https://github.com/backbar-dev/machine/blob/main/docs/adding-an-existing-image.md).

**Another host.** Follow `docs/STANDALONE.md` in the publishing repository. The app and its SQLite records can move together. The new operator provides storage, backups and HTTPS. The standalone example uses Authelia for sign-in. Check who can reopen the records before turning off the original copy.
