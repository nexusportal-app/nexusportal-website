---
title: "How to create an XLSForm: a step-by-step guide with examples"
menuTitle: XLSForm guide
description: Learn to write an XLSForm for KoboToolbox or ODK. Survey, choices and settings sheets, skip logic, constraints, repeat groups, and an example file.
---

An XLSForm is a survey written as a spreadsheet: one row per question. KoboToolbox, ODK and NexusPortal all read this format, so you can write a form once and use it in any of them.

This guide builds a short household survey. You can follow it in Excel, or in our [free standalone editor](/xlsform-editor), which needs no account. To start from the finished form, [download the example (.xlsx)](/xlsform-example.xlsx).

## The three sheets

| Sheet | What it contains | Required |
|---|---|---|
| `survey` | The questions, in order | Yes |
| `choices` | The answers of the multiple choice questions | Only if the form has some |
| `settings` | The title, identifier and version of the form | No, but recommended |

Write the names of the sheets and columns exactly like this, in lowercase.

## 1. Write the questions

In the `survey` sheet, start with three columns:

| type | name | label |
|---|---|---|
| text | `household_name` | Name of household |
| integer | `household_size` | How many people live in this household? |
| select_one status | `displacement_status` | Displacement status |

- **type** is the kind of answer: `text`, `integer`, `date`, `geopoint`, `image` and so on. The [form editor page](/docs/form-editor#question-types) lists the most useful ones.
- **name** identifies the question in formulas and exports. Use letters, numbers and underscores, without spaces, and give each question its own name.
- **label** is the question as people read it.

Add a `required` column with `yes` for the questions that can't be skipped.

Take the time to choose each `name`. It stays with your data long after the survey, in every formula, dashboard and script. `household_size` is still clear in a year; `q17` isn't. [Why question names matter](/blog/xls-form-question-name) gives concrete cases.

## 2. Add the answers

`select_one status` means "one answer from the list called `status`". Use `select_multiple` to accept several. Write the list in the `choices` sheet:

| list_name | name | label |
|---|---|---|
| status | `idp` | Internally displaced |
| status | `returnee` | Returnee |
| status | `resident` | Long-term resident |

Several questions can use the same list. Country of birth, nationality and country of residence only need one list of countries.

## 3. Show a question only when it is needed

Write a condition in the `relevant` column. The question appears only when the condition is true:

| type | name | label | relevant |
|---|---|---|---|
| date | `displacement_date` | When did you leave? | `${displacement_status} = 'idp'` |
| text | `needs_other` | Which other needs? | `selected(${needs}, 'other')` |

`${displacement_status}` is the answer to that question, and `'idp'` is the `name` of the choice, not its label. For a `select_multiple` question, use `selected()` instead of `=`, because the answer can contain several choices.

## 4. Refuse impossible answers

Write a rule in the `constraint` column and explain it in `constraint_message`. The dot is the answer being entered:

| type | name | constraint | constraint_message |
|---|---|---|---|
| integer | `household_size` | `. > 0 and . <= 20` | Enter a number between 1 and 20 |

## 5. Repeat questions for each person

Put the questions between `begin_repeat` and `end_repeat`. With `repeat_count`, the form asks them as many times as needed:

| type | name | label | repeat_count |
|---|---|---|---|
| begin_repeat | `member` | Household member | `${household_size}` |
| integer | `age` | Age | |
| select_one gender | `gender` | Gender | |
| end_repeat | | | |

Use `begin_group` and `end_group` to put questions under one title without repeating them.

Repeated answers are harder to analyse, because one household gives several rows. See [Repeat groups](/docs/repeat-groups) before you add many of them.

## 6. Calculate a value

The type `calculate` works out a value without showing it. Write the formula in the `calculation` column:

| type | name | calculation |
|---|---|---|
| calculate | `is_child` | `if(${age} < 18, 1, 0)` |
| calculate | `children_count` | `sum(${is_child})` |

Put `is_child` inside the repeat group and `children_count` after it, to count the children of the household. The [ODK reference](https://docs.getodk.org/form-operators-functions/) lists all the functions.

## 7. Add languages

Replace the `label` column with one column per language: `label::English (en)` and `label::French (fr)`. Do the same in `choices`, and for `hint` and `constraint_message` if you use them. The `name` column never changes.

## 8. Fill in the settings

The `settings` sheet has a single row under its headers:

| form_title | form_id | version |
|---|---|---|
| Household survey | `household_survey` | 1 |

Change the version each time you publish the form again.

## 9. Check the form

Excel doesn't know the rules of XLSForm. You can work for hours without seeing that a typo in one formula will block the whole form.

Upload your file to the [free standalone editor](/xlsform-editor). It checks the form with pyxform, the converter that KoboToolbox and ODK use, and shows it next to the table so that you can fill it in.

![An error message in the preview after a question was renamed](/docs/preview-error.webp)

The most common errors are:

| Error | How to fix it |
|---|---|
| There is no survey element named… | A formula uses a question that doesn't exist. Look for a typo, or a question that you renamed. |
| A list is missing | The list after `select_one` isn't in `choices`. The two names must be identical. |
| A group isn't closed | Each `begin_group` needs an `end_group`, and each `begin_repeat` an `end_repeat`. |
| Two questions have the same name | Rename one of them, and check the formulas that use it. |

Then fill in the form as a respondent would, including the unusual cases, such as a household of one person or an answer of "other".

## 10. Use the form

- **KoboToolbox:** click **NEW**, then **Upload an XLSForm**. If you use NexusPortal, you can then [connect the form](/docs/connect-kobotoolbox) to analyse its data.
- **NexusPortal:** [create a form](/docs/create-a-form) and [upload the file](/docs/form-versions#upload-a-file). The same editor is built in, so you can keep editing the form there and collect answers without downloading it again.
- **ODK Central:** create a form in your project and upload the file.
