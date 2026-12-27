---
title: Collect data with a NexusPortal form
menuTitle: Collect data
description: Open a NexusPortal form, share its link with enumerators or respondents, and receive the answers in your data table. No app to install.
toConfirm:
  - Stop the collection. In the code, an archived form still accepts answers from people who have the link. To fix or to confirm.
---

People fill in a NexusPortal form in their web browser, on a phone, a tablet or a computer. There is no app to install and no account to create.

If your form is [connected to KoboToolbox](/docs/connect-kobotoolbox), keep collecting with KoboToolbox, in the browser or in KoboCollect. The submissions arrive in NexusPortal by themselves.

## 1. Deploy the form

Only a deployed form can be filled in. In the **Form** tab, open the versions and check that the last one is marked **Live**. If it is a draft, click **Deploy last version**. See [Upload and versions](/docs/form-versions#deploy-the-new-version).

## 2. Test it

1. Open the **Data** tab of the form and click **Open form**, above the table on the right.
2. Fill in the form from beginning to end, in each language, on the type of phone your team uses.
3. Submit it, then find your answers in the [data table](/docs/data-table).
4. Give your test submissions the status **Rejected**, or [delete them](/docs/edit-and-validate-submissions#delete-submissions), before the real collection starts.

## 3. Share the link

**Open form** opens a page whose address stays the same, even when you deploy a new version. Copy this address and send it to the people who will fill in the form.

> [!WARNING]
> Anyone who has the link can submit answers. Send it only to the people concerned, and check the submissions before you use them.

After each submission, the page shows an empty form, ready for the next one.

## Know who sent a submission

Someone who is signed in to NexusPortal has their email saved with the submission, in the **Submitted By** column. For the others, this column is empty. If you need to know who collected the data, ask enumerators to sign in first, or add a question with their name or code.

## The location

The browser asks for permission to share the location. If the person accepts, it is saved with the submission. If they refuse, they can still submit the form.

When the location itself matters, for example for a water point, add a `geopoint` question and make it required.

## Stop the collection

Tell the people who have the link that the collection is over, then archive the form in its **Settings**. The data stays available.

Archiving removes the **Open form** button, but the link keeps working. If someone submits answers late, filter the table by date to leave them out.

## ODK Collect and KoboCollect

A form built in NexusPortal can't be opened in ODK Collect or KoboCollect. If your team needs one of these apps, build the form in KoboToolbox and connect it.
