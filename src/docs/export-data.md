---
title: Export submissions to Excel
menuTitle: Export data
description: Download the submissions of a form as an Excel file, with your filters, your columns and your language, and one sheet per repeat group.
---

You rarely need an export to look at your data: the [data table](/docs/data-table) and the [dashboards](/docs/create-a-dashboard) are always up to date. Export when you need a file, for example for a partner or for a statistics tool.

## Export the table

1. Open the **Data** tab of the form.
2. Prepare the table: the file contains what you see.
3. Click the download button, the arrow pointing down, at the top right of the table.

You get an Excel file (`.xlsx`).

## What the file contains

| In the table | In the file |
|---|---|
| Filters | Only the submissions that match |
| Hidden columns | Left out |
| Sorting | Kept |
| Language | Questions and answers in the language you chose |
| Repeat groups | One more sheet for each group |

To export everything, remove the filters with the crossed-out funnel and choose the **Default** view.

## Use the repeat groups

The first sheet, `data`, has one row per submission. Each [repeat group](/docs/repeat-groups) has its own sheet, with one row per person or item. The ID of the submission is in both sheets, so you can match them in Excel with a lookup.

Before you export, show the group as **Squashed in 1 column** in the table. With **New rows**, the answers about the household are repeated in the first sheet.

## Export one repeat group

Open the tab of the group, filter it if needed, and use the same download button.

## Protect the file

An exported file is no longer covered by your [access rules](/docs/access-rules), and nobody can take it back.

- Hide the columns with names, phone numbers and locations before you export, unless you need them.
- Delete the file when you no longer need it.
