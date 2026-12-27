---
title: Combine several forms in a unified database
menuTitle: Unified database
description: Bring submissions from several forms into one standard table that stays up to date, even when the forms use different names and choices.
toConfirm:
  - The exact steps to create a unified database, and whether its columns are defined in the Form tab.
  - Whether deleting or editing a source submission updates its row in the database.
  - Whether rows can be edited in the database itself.
---

Activities are often spread over several forms. Each one asks for the region, the donor or the household members in its own way, so a simple total means exporting and rebuilding the same file every month.

A **unified database** solves this. It is one table with one set of columns, filled from all your forms.

## How it works

1. You define the columns you want: region, donor, sector, number of people, and so on.
2. For each source form, an [action](/docs/actions) says how to turn a submission into a row of that table.
3. When a submission arrives in a source form, its row is added to the database.

For example, in the demo workspace, three forms feed the same database.

![Three actions, each pulling the data of one form](/docs/action-list.webp)

## Prepare your columns

This is the most important part, and it needs no tool. Before you create anything:

- **List the figures you report.** Each one tells you which columns you need. Leave out the rest.
- **Compare the forms.** For each column, note which question holds it in each form.
- **Choose one list of values.** If one form uses `bhab` and another `bha` for the same donor, decide which one to keep.
- **Add the source.** A column with the name of the original form lets you check a total later.

## Create it

In the left menu, click **+** next to **Library**, then choose **Unified database**.

![The types of items you can add to the library](/docs/new-item.webp)

Then open its **Action** tab to [write an action](/docs/actions) for each source form.

## Use it

A unified database has the same tabs as a form. You can:

- filter it in the [data table](/docs/data-table), with one tab per repeat group,
- build a [dashboard](/docs/create-a-dashboard) from it,
- control who sees it with [access rules](/docs/access-rules).

## Check your first results

Take one form and one month. Count the submissions in the source form, then in the database, with the same filter. If the numbers differ, the action skips or duplicates some rows.
