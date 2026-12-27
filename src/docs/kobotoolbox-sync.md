---
title: How synchronization with KoboToolbox works
menuTitle: How synchronization works
description: What is copied between KoboToolbox and NexusPortal, in which direction and when, and how Kobo submissions count towards your plan.
toConfirm:
  - Submissions deleted in KoboToolbox. The sync is meant to remove them, but the code compares the wrong identifier, so they probably stay in NexusPortal.
---

## What is copied, and in which direction

| What happens | What you get |
|---|---|
| Someone submits the form in KoboToolbox | The submission arrives in NexusPortal by itself |
| Someone edits a submission in KoboToolbox | The change arrives at the next sync |
| The questions change in KoboToolbox | The new questions appear after the next sync |
| You edit a submission in NexusPortal | The change is sent to KoboToolbox |
| You set a validation status in NexusPortal | The status is sent to KoboToolbox |
| You delete a submission in NexusPortal | It is also deleted in KoboToolbox |

KoboToolbox remains the place where the form is built and filled in. NexusPortal keeps its own copy of the data, which is what the table, the dashboards and the access rules use.

## Sync a form

Every form is synced once a day, during the night. To get the latest changes now, for example before you send a report, open the form, go to the **Data** tab and click **Sync**. You need Admin access.

If new submissions don't arrive by themselves, your Kobo account may not be allowed to change the settings of that form. **Sync** still brings them.

## When both sides change the same submission

After a sync, NexusPortal contains the version of KoboToolbox. As your own changes are sent there as you make them, nothing is lost in normal use. Avoid correcting the same submission in both tools at the same time.

## Change the form

Change the questions in KoboToolbox and deploy the form there. The **Form** tab only shows them.

To stop using KoboToolbox for a form, open its **Settings** and turn off **Connected to Kobo**. The data stays in NexusPortal, and you can then edit the form there.

## Editing can be slower

When you edit a connected form, each change is also sent to KoboToolbox, which limits how fast it accepts them. Editing a large number of rows can therefore take longer than on a form built in NexusPortal.

## What counts towards your plan

You can import all your existing Kobo submissions, whatever their number. After that, each new submission imported from KoboToolbox counts towards your monthly limit. See [Plans and limits](/docs/plans-and-limits).

## Who can see the data

The sharing settings of KoboToolbox are not used in NexusPortal. Set who can see the form with [access rules](/docs/access-rules).
