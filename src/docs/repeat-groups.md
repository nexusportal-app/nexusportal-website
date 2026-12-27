---
title: Analyse repeat groups (begin_repeat)
menuTitle: Repeat groups
description: See the answers of a begin_repeat group as rows, columns or a single cell, or open them in their own table. No export or formula needed.
toConfirm:
  - Whether the answers of a repeat group can be filtered in the main table in the three views, or only with "New rows".
  - How nested repeat groups are shown.
---

A household survey often asks the same questions about each person of the household. In XLSForm, this is a **repeat group**, written with `begin_repeat` and `end_repeat`.

One submission then contains several people, which doesn't fit in a normal table. NexusPortal gives you two ways to work with them.

## Open the group in its own table

Each repeat group has a tab next to the other tabs of the form, such as **Household members**. It has one row per person.

Use it when your question is about people, not households: how many women over 60, how many children with a disability.

## Show the group in the main table

In the **Data** tab, click the button with the arrow, next to the language, and choose how to show the group.

![Choosing how to show household members in the data table](/docs/repeat.webp)

| Option | What you see | Best for |
|---|---|---|
| **Squashed in 1 column** | All the people in one cell | Reading a household at a glance |
| **New rows** | One row per person | Filtering and counting people |
| **New columns** | One set of columns per person | One row per household, for example to copy it into Excel |

If the form has several repeat groups, choose which one to show under **Select group to repeat**.

> [!WARNING]
> With **New rows**, the answers about the household are repeated on each row. A household of four that received 62 kits appears four times with 62. Don't add up those columns in this view.

The ID shows which rows belong together: `6fa5b10431#1` and `6fa5b10431#2` are the first two people of the same submission.

## Create a repeat group

See [Group questions](/docs/form-editor#group-questions) in the form editor.
