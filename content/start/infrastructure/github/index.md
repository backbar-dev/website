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

In Terminal, run `gh auth login`. Choose GitHub.com and follow the prompts. See [Theatre’s setup guide](https://github.com/backbar-dev/theatre/blob/main/SETTING-UP.md) for help. Replace `rowing-club/server` below with the owner and repository name on GitHub. Use the last part alone after `cd`.

```
gh repo clone rowing-club/server -- --recurse-submodules
cd server
scripts/new-server setup-laptop
```

Setup uses Homebrew on a Mac. On Linux, the check stops and prints instructions for missing tools. Follow them, including any steps to add the programs to your path. If you reopen Terminal, return to your server folder. Run `scripts/new-server setup-laptop` again until all checks pass.

## Cost

A personal account can be free. Check [GitHub’s plans](https://github.com/pricing) for private repository controls and update costs.
