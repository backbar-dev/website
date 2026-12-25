---
title: "An AWS account"
weight: 6
short: "AWS"
caption: "Account access and service region"
intro: "Backbar normally uses Amazon Web Services for backups, logs, sign-in email and an alarm if the server goes offline."
ready: "You have your profile and region, or the repository already covers backups, logs and monitoring."
questions: ["aws_profile","aws_region"]
checks: ["outside-services"]
requirement: "First setup"
---

## Account access

Ask your AWS administrator which account to use. Setup needs permission to create users, storage and monitoring services. For a new account, open [AWS sign-up](https://portal.aws.amazon.com/billing/signup). Have your email address, phone and billing details handy.

## Sign in on your computer

After the [GitHub step](/start/infrastructure/github/), use an AWS profile with temporary credentials. Setup won’t accept long-term access keys. If you need a profile, ask your administrator for one.

For [browser sign-in](https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-sign-in.html) with an IAM user or role, ask your administrator to check that you have the `SignInLocalDevelopmentAccess` permission.

1. Run `aws --version` in Terminal. If the command is missing or the version is below 2.32.0, [install or update the AWS CLI](https://docs.aws.amazon.com/cli/latest/userguide/getting-started-install.html) for your computer. Run the version check again.
2. For a new profile named `club`, run `aws login --profile club` and follow the browser prompts.

In the AWS console, open the region menu. Choose a region that meets your storage requirements and keep its code with your profile name. For the [Australian health option](/start/infrastructure/server/), setup accepts only `ap-southeast-2` or `ap-southeast-4`.

## Services

With a new repository, you’ll need this AWS account for S3 backups, off-server logs and an alarm if the server stops responding. If you already have buckets for backups or logs, they must belong to that account. Setup uses the same region for Amazon SES unless you [choose another mail service](/start/infrastructure/email/).

If you’re using an existing repository, leave the profile blank only if the settings for backups, logs and the alarm are already in place. Have the monitoring service’s ping address ready if setup asks for it. You’ll still need a way to send sign-in codes.

## Cost

Use the [AWS Pricing Calculator](https://calculator.aws/) for storage, transfers, requests, monitoring and email. Check prices after credits expire.
