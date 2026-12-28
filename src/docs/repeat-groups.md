---
title: Analyse repeat groups (begin_repeat)
menuTitle: Repeat groups
description: See the answers of a begin_repeat group as rows, columns or a single cell, or open them in their own table. No export or formula needed.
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

To filter on an answer about a person, use **New rows** or the table of the group.

If the form has several repeat groups, choose which one to show under **Select group to repeat**.

> [!WARNING]
> With **New rows**, the answers about the household are repeated on each row. A household of four that received 62 kits appears four times with 62. Don't add up those columns in this view.

The ID shows which rows belong together: `6fa5b10431#1` and `6fa5b10431#2` are the first two people of the same submission.

## A group inside another group

A repeat group can contain another one, for example the illnesses of each household member. The inner group has its own tab, with one row per illness. The `_parent_index` column gives the number of the person it belongs to. In the main table, only the outer groups can be shown as rows or columns.

## Create a repeat group

See [Group questions](/docs/form-editor#group-questions) in the form editor.
