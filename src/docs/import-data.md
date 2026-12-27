---
title: Import data from an Excel file
menuTitle: Import data
description: Add submissions to a form from an Excel file, or update existing ones by ID. Template, columns, dates and repeat groups explained.
draft: true
toConfirm:
  - Test an import before publishing. The code sends the rows to KoboToolbox and looks for the form with the wrong identifier, so the import seems to fail for every form.
  - Whether the import is meant to work for forms built in NexusPortal, or only for forms connected to KoboToolbox.
  - What the person sees when a row is wrong.
---

If your data is in an Excel file, you can add it to a form. You need Admin access.

## 1. Get the template

1. Open the **Data** tab of the form.
2. Click **Import Data**, the arrow pointing up above the table.
3. Choose **Generate Excel Template**.

The file has one column per question. For the questions with one answer, each cell offers the list of choices.

## 2. Fill it in

- Keep the first row as it is. It contains the **names** of the questions, not their labels.
- Write one submission per row.
- Write the **name** of a choice, such as `kharkiv`, not its label.
- Format the dates as dates in Excel, not as text.
- Remove totals, merged cells and empty rows.

## 3. Add a repeat group

Add one sheet per [repeat group](/docs/repeat-groups), with the name of the group.

1. In the first sheet, add a column `_index` and number the rows.
2. In the sheet of the group, add a column `_parent_index`. On each row, write the number of the submission it belongs to.

| `_parent_index` | `age` | `gender` |
|---|---|---|
| 1 | 34 | female |
| 1 | 8 | male |
| 2 | 61 | female |

Here, the first submission has two household members and the second has one.

## 4. Import

Click **Import Data**, then **Upload New Data**, and select your file. Start with two or three rows and check them in the table before you import the rest.

## Update existing submissions

1. [Export](/docs/export-data) the submissions to get their ID.
2. Prepare a file with a column named `ID` and the columns to change.
3. Click **Import Data**, then **Update Existing Data**.

A row without an ID is ignored.
