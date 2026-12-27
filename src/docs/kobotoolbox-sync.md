---
title: How synchronization with KoboToolbox works
menuTitle: How synchronization works
description: What is copied between KoboToolbox and NexusPortal, in which direction and when, and how Kobo submissions count towards your plan.
toConfirm:
  - New submissions. Do they arrive by themselves, or only after clicking Sync? The site says both.
  - What happens in NexusPortal when the questions of the form change in KoboToolbox.
  - What happens when the same submission is changed on both sides.
  - Whether deleting a submission on one side deletes it on the other.
  - Whether a validation status set in NexusPortal is copied to KoboToolbox.
---

## What is copied, and in which direction

| What happens | What you get |
|---|---|
| You edit a submission in NexusPortal | The change is sent to KoboToolbox |
| Someone edits a submission in KoboToolbox | The change arrives in NexusPortal when the form is synced |

KoboToolbox remains the place where the form is built and filled in. NexusPortal keeps its own copy of the data, which is what the table, the dashboards and the access rules use.

## Sync a form

Open the form, go to the **Data** tab and click **Sync**. Do this whenever you need the latest changes made in KoboToolbox, for example before you send a report.

## Editing can be slower

When you edit a connected form, each change is also sent to KoboToolbox, which limits how fast it accepts them. Editing a large number of rows can therefore take longer than on a form built in NexusPortal.

## What counts towards your plan

You can import all your existing Kobo submissions, whatever their number. After that, each new submission imported from KoboToolbox counts towards your monthly limit. See [Plans and limits](/docs/plans-and-limits).

## Who can see the data

The sharing settings of KoboToolbox are not used in NexusPortal. Set who can see the form with [access rules](/docs/access-rules).
