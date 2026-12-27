---
title: Edit and validate submissions
menuTitle: Edit and validate
description: Correct answers one by one or several at once, and give each submission a validation status. A simple review workflow in NexusPortal.
---

To correct data, you need **Write** access to the form. See [Access rules](/docs/access-rules).

## Correct one submission

Click the pencil at the start of the row to open the submission, change the answers and save.

## Change several rows at once

1. In the table, select the cells to change in one column. Drag over them as in a spreadsheet.
2. Choose or type the new value in the bar above the table.
3. Confirm with the check mark.

![Setting the same validation status for eight submissions](/docs/validation.webp)

The new value replaces the previous one in all the selected rows. Check the counter at the top right before you confirm: it shows how many cells will change.

Some answers can't be changed this way, such as photos, locations and [repeat groups](/docs/repeat-groups). Open the submission with the pencil instead.

To be sure you change the right rows, [filter the table](/docs/data-table#filter-and-sort) first.

## Give a validation status

The **Validation** column says whether a submission has been checked. The statuses are:

| Status | When to use it |
|---|---|
| **Approved** | The submission is correct |
| **Pending** | It is waiting for something, such as an answer from the field |
| **Rejected** | It must not be used |
| **Flagged** | It looks unusual and needs attention |
| **UnderReview** | Someone is checking it |

These meanings are a suggestion. NexusPortal doesn't impose them, so agree on yours with your team. **Blank** removes the status.

## Delete submissions

Only people with **Admin** access can delete. Click the row numbers, on the left, to select the submissions, then use the delete button above the table.

> [!WARNING]
> You can't undo a deletion yourself. For a form connected to KoboToolbox, the submissions are also deleted in KoboToolbox. If you have a doubt, use the **Rejected** status instead.

## A simple review routine

1. Filter the **Validation** column on empty statuses. These are the new submissions.
2. Use the [distribution](/docs/data-table#see-the-distribution-of-a-column) of the main columns to find unusual values.
3. Correct what you can, and flag what needs a call to the field.
4. Approve the rest in one go.

The overview of the workspace shows the share of each status, so everyone can see what is left to review.

## Who changed what

Every correction is recorded with its author, its date and the previous value. See [Change history](/docs/change-history).
