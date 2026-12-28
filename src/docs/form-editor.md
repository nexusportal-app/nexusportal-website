---
title: Edit an XLSForm in the form editor
menuTitle: Form editor
description: Use the NexusPortal XLSForm editor. Question types, skip logic, validation, repeat groups, live preview and error messages, with examples.
---

The form editor looks like a spreadsheet, but it knows the XLSForm standard. It suggests the types and the lists, shows the form next to the table, and checks it while you work.

![The form editor, with the preview of the form on the right](/docs/form-editor.webp)

Open it from the **Form** tab of your form. This page describes the editor inside NexusPortal, where your form is saved in your workspace and can be deployed to collect answers.

The same editor also exists as a [free standalone web app](/xlsform-editor), without an account. It only edits forms: they are saved in your browser, and you download them as `.xlsx` files.

## Add and edit rows

- To add rows, select a row, enter a number at the bottom, and click **Add before** or **Add after**.
- To edit a cell, select it and type, or use the bar above the table for long texts.
- To undo or redo, use the arrows at the top.

Click **Save** when you are done. Until then, the changes are not saved. Saving creates a draft: people keep filling in the current version until you [deploy the new one](/docs/form-versions#deploy-the-new-version).

If you prefer to work in Excel, you can [upload an XLSForm file](/docs/form-versions#upload-a-file) instead.

## Question types

| Type | Use it for |
|---|---|
| `text` | A short or long text |
| `integer`, `decimal` | A whole number, a number with decimals |
| `range` | A number on a scale |
| `select_one`, `select_multiple` | One answer, or several, from a list |
| `select_one_from_file` | One answer from a list kept in a separate file |
| `date`, `datetime` | A date, with or without the time |
| `today` | The date of the interview, filled in automatically |
| `geopoint`, `geotrace`, `geoshape` | A point, a line or an area on a map |
| `image`, `audio`, `video`, `file` | A photo, a recording or a document |
| `barcode` | A code read by the camera |
| `note` | A text to read, without an answer |
| `calculate` | A value worked out from other answers |

## Group questions

Put `begin_group` before the first question and `end_group` after the last one. The group appears as a block with its own title.

To ask the same questions several times, for example for each household member, use `begin_repeat` and `end_repeat`. The [repeat groups](/docs/repeat-groups) page explains how to work with the answers afterwards.

## Show a question only when it is needed

Write the condition in the `relevant` column. This question only appears for people who are displaced:

| type | name | label | relevant |
|---|---|---|---|
| select_one status | `displacement_status` | Displacement status | |
| date | `displacement_date` | When did you leave? | `${displacement_status} = 'idp'` |

`${displacement_status}` is the answer to the question with that name. `'idp'` is the name of the choice, not its label.

## Refuse impossible answers

Write the rule in the `constraint` column, and explain it in `constraint_message`. The dot stands for the answer being entered.

| type | name | constraint | constraint_message |
|---|---|---|---|
| integer | `household_size` | `. > 0 and . <= 20` | Enter a number between 1 and 20 |

Always write a message. Without it, the person only knows that their answer was refused, not why.

## Calculate a value

Use the type `calculate` and write the formula in the `calculation` column, such as `${adults} + ${children}`. The result is saved with the submission but isn't displayed.

For the full list of functions, see the [ODK reference](https://docs.getodk.org/form-operators-functions/).

## Fix an error

When the form contains an error, the preview keeps showing the last version that worked, with a message above it.

![An error message in the preview after a question was renamed](/docs/preview-error.webp)

Here, `displacement_status` was renamed to `status`, but another question still uses the old name. Correct the reference, and the message goes away.

This is the most common error. When you rename a question, look for its old name in the `relevant`, `constraint` and `calculation` columns.

## Work on a long form

- The funnel under a column name filters the rows, for example to see only the `select_one` questions.
- The table button at the top hides the columns you don't use.
- The small chart under a column name counts its values, which helps to find a type or a list used by mistake.
