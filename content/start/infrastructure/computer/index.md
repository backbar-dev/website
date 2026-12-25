---
title: "A computer with a terminal"
weight: 1
short: "Computer"
caption: "A Mac or Linux computer with Python 3.9 or later"
intro: "Open Terminal on a computer where you can install software."
ready: "Git and the GitHub CLI print their versions. Python is 3.9 or later."
questions: []
checks: ["tools"]
requirement: "Required"
---

## On a Mac

Press **Command and Space**, type **Terminal** and press Return. Install [Homebrew](https://brew.sh/) if needed. Follow **Next steps** at the end of the installation, then reopen Terminal.

Install Git, the GitHub command line tool and Python.

```
brew install git gh python
```

## On Linux

Open Terminal. On Debian or Ubuntu, install Git and Python 3 with `sudo apt install git python3`. Follow the [GitHub CLI instructions for Linux](https://github.com/cli/cli/blob/trunk/docs/install_linux.md) to install `gh`.

## Check your tools

Run these commands in Terminal. Each should print a version number.

```
git --version
gh --version
python3 --version
```

Setup needs **Python 3.9 or later**. If you see an older version, update Python and check again before copying the server settings from [GitHub](/start/infrastructure/github/).

## Cost

The tools are free. On a work computer, check that you have permission to install them.
