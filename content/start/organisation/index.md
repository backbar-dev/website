---
title: Access to the crew log
role: Configure
weight: 1
type: practical
intro: Alex needs to read the previous crossing and add a note. Jamie also needs to see how many notes the crew has saved. Try both roles locally before giving anyone access.
---

## The people and the work

Ask the app maker for `backbar.yaml` and `design-docs/access-matrix.md` from the same version of Ferry log. If you’re trying this on your own, [make a local copy first](/start/creator/).

The sample app has two roles. Each crew member can read the notes everyone else has written.

- **Alex needs User.** With that role, Alex can sign in, read the shared log and add a note at `/notes`.
- **Jamie needs User and Administrator.** The extra role gives Jamie access to the count at `/admin`.

Anyone can read the home page. The notes require sign-in, even on the club’s network.

## A check before anyone signs in

Find the rows for reading and adding notes in the access matrix. The declaration covers both `GET /notes` and `POST /notes`. If the club needs private notes, the sample app gives other readers too much access. Ask the maker to change the app, declaration and checks before using it.

Compare the count row with `GET /admin`. Only administrators should be able to see the count. If the files disagree, give the app maker the row and the address that need attention.

## A trial on your computer

With the local copy running, open `http://127.0.0.1:8080/dev/identity`. This form is available only in the development build.

1. Use `alex@example.org` with the role `user`. Open `/notes`, enter a fictional crossing and choose **Save the note**. Check that Alex cannot see the count at `/admin`.
2. Return to `/dev/identity` and use `jamie@example.org` with `user,admin`. Jamie should be able to read the crossing and see the count.

If either result differs, give the app maker the role, page and result. If both checks pass, [restart Ferry log and find the same crossing](/start/creator/#after-a-restart).

When the club agrees on the list, give the names and roles to the person who manages sign-in. Repeat the checks on the installed app before anyone adds real records.
