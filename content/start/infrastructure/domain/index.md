---
title: "A domain and DNS access"
weight: 5
short: "Domain and DNS"
caption: "The address your apps will use"
intro: "You can use part of a domain you already have. You’ll need access to the place where its address records are kept."
ready: "You have a domain and know who can change its DNS records."
questions: ["domain","dns"]
checks: ["domain","dns"]
requirement: "Required"
---

## An existing domain

Choose an unused name. If you own `example.org`, you could use `club.example.org` for Backbar. Give setup that name without `https://` or a trailing slash.

Open the domain’s **DNS records** or **Manage DNS** page. If you can’t find it, [check which company runs the nameservers](https://www.namecheap.com/support/knowledgebase/article.aspx/10837/93/how-to-find-your-domains-dns-provider/). If you can only view the records, arrange for the person who can change them to help with setup.

## A new domain

Search for a name with a registrar. [Namecheap’s domain search](https://www.namecheap.com/domains/registration/gtld/org/) is one example. Compare the renewal price with the first year’s offer before you register.

## During setup

If your domain uses Route 53 in the same AWS account, choose `route53` to let setup add the records.

Otherwise choose `manual`. If Route 53 can’t add the records, follow the same manual steps.

In step 9 of `SETTING-UP.md`, add each website A record and any email records that setup prints. Copy the names and values exactly. For website records, choose **DNS only** and turn off proxying and CDN. Leave unrelated records alone.

Check that each website hostname points only to the new server. Look for old A (IPv4), AAAA (IPv6) or CNAME records. If a name is in use, check with its owner before making changes.

## How to tell when the sites are ready

If setup prints a command to check the containers, run it straight away, even if the homepage works.

If setup is waiting for DNS, the server checks every five minutes. After the [ready alert](/start/infrastructure/alerts/), repeat the step 7 command for your computer in the same folder. Without phone alerts, do this after the next check.

Wait for **every site** to answer. Close any page that shows a certificate warning.

## Cost

Using a name under an existing domain often avoids a second registration. Check the yearly renewal price and any separate DNS hosting fee.
