---
title: "A GitHub account"
weight: 3
short: "GitHub"
caption: "Access to the private repository"
intro: "GitHub keeps the server’s settings in a private repository. Backbar uses it to deliver updates."
ready: "You administer the private repository, have a local copy and have checked the tools."
questions: []
checks: ["signing","codeowners"]
requirement: "Required"
---

## Choose the repository

[Sign in to GitHub](https://github.com/login) or [create an account](https://github.com/signup). The account running setup needs **administrator access** to the private server repository. If someone invited you, check your role with them.

For a new server, open [Theatre](https://github.com/backbar-dev/theatre). Choose **Use this template**, then **Create a new repository**. Choose the owner, enter a name and select **Private**.

## Copy the settings to your computer

Run `gh auth login` in Terminal. Choose **GitHub.com**, then **SSH**. Let `gh` create a new SSH key. Give it a passphrase and save the passphrase in your password manager. Choose **Login with a web browser**.

Run `gh auth status` to check you are signed in. For help, see [Theatre’s setup guide](https://github.com/backbar-dev/theatre/blob/main/SETTING-UP.md).

Use your own `owner/repository` in place of `rowing-club/server`. After `cd` use just the repository name.

```
gh repo clone rowing-club/server -- --recurse-submodules
cd server
scripts/new-server setup-laptop
```

Setup uses Homebrew on a Mac. On Linux, the check stops and prints instructions for missing tools. Follow them, including any steps to add the programs to your path. If you reopen Terminal, return to your server folder. Run `scripts/new-server setup-laptop` again until all checks pass.

## Cost

A personal account can be free. Check [GitHub’s plans](https://github.com/pricing) for private repository controls and update costs.
