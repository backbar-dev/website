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

Open `internal/web/templates/home.html`. In the first paragraph below `</h1>`, replace the text with “Record the crossing for the next crew.” Keep the paragraph tags. Save the file and start the app.

    make run

Open `http://127.0.0.1:8080/` in your browser. You should see **Ferry log** and the sentence you wrote. [Save a crossing as Alex and check it as Jamie](/start/organisation/#a-trial-on-your-computer).

## After a restart

Stop the app with **Ctrl+C**. In the same folder, run `make run` again. Open `http://127.0.0.1:8080/notes`. If you need to sign in again, enter Jamie’s details at `/dev/identity` and return to `/notes`.

Check that the crossing appears once. The local copy keeps its notes in `data/dev.db`. If the crossing is missing, check which folder you started the app from before you add another note.

## A container for the club

Stop the app. Run the tests and compare the edited app with the setup commit you saved earlier.

    make test
    go run github.com/backbar-dev/circuit/cmd/kitcompat -base "$BASE" .

When both checks pass, start Docker and run `make image` to build a local image called `ferry-log`. The trial uses a placeholder registry address. Keep it and the trial data on your computer.

For a real installation, follow **Deploying** in the new `README.md`. Set up a fresh copy for your repository. Bring across the features, tests and design decisions you want to keep. Check the data class with the club before recording anything about real people.

Once the build on `main` has published the image, follow `docs/DEPLOYING.md`. Give the operator the reviewed `backbar.yaml`, the full image reference with its digest, the commit, the app address, the setting names and the roles. Keep passwords and keys out of the handover.

## Other starting points

**An existing app.** You can keep a container written in another language. Use [Machine’s guide to installing a declared app](https://github.com/backbar-dev/machine/blob/main/docs/04-server-repo.md#an-app-declared-in-backbaryaml) if it supplies `backbar.yaml`. For an image on its own, [prepare a handover file](https://github.com/backbar-dev/machine/blob/main/docs/adding-an-existing-image.md).

**Another host.** Follow `docs/STANDALONE.md` in the publishing repository. The app and its SQLite records can move together. The new operator provides storage, backups and HTTPS. The standalone example uses Authelia for sign-in. Follow [the checks for moving the log](/start/operate/#a-move-to-another-host) before the crew starts work on the new host.
