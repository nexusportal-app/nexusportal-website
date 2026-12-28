---
title: Data security and hosting
menuTitle: Data security
description: Where NexusPortal stores your data, how people sign in, how access is checked, and good practices to protect sensitive information.
toConfirm:
  - No backup exists yet, so this page doesn't mention any. Add it once automatic backups are in place.
  - A data processing agreement (DPA), if you decide to offer one.
  - Access. The sentence on server checks is only true once the unprotected routes listed in the thread are fixed.
---

## Where the data is

NexusPortal is hosted by [Hetzner](https://www.hetzner.com), a German provider. The application servers and the files are in Finland, in the European Union.

NexusPortal does not sell or trade user data in any form. See the [privacy policy](/privacy).

## How the data is protected

- **In transit.** All exchanges with the platform use HTTPS.
- **Sign-in.** People use their Microsoft or Google account, so the rules of your organization apply, such as two-step verification. NexusPortal stores no password.
- **Access.** Each request is checked on the server. People only receive the data they are allowed to see.
- **Traceability.** Changes to submissions are recorded in the [history](/docs/change-history).

## Delete your data

An admin can delete a form, a dashboard or a whole workspace. A workspace has to be empty first: delete its forms and dashboards, then the workspace itself in its settings.

## What depends on you

- **Collect less.** The safest data is the data you don't ask for. Remove the questions nobody uses.
- **Limit access.** Use [access rules](/docs/access-rules) with a filter for sensitive forms, and prefer jobs or groups to individual emails.
- **Watch what leaves the platform.** A copied table or an [automatic email](/docs/email-notifications) is no longer covered by your access rules.
- **Choose who opens your dashboards.** Anyone who has the link, or only the members of your workspace. See [Who can see it](/docs/publish-a-dashboard#who-can-see-it).
- **Check small numbers.** A [published dashboard](/docs/publish-a-dashboard#before-you-share-it-widely) can identify someone without showing a name.

## Report a problem

If you think someone has seen data they shouldn't have, write to [contact@nexusportal.app](mailto:contact@nexusportal.app).

The [status page](/status) shows whether the platform is working.
