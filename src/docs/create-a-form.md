---
title: Create a form in NexusPortal
menuTitle: Create a form
description: Create a new XLSForm in NexusPortal, add questions and choices, check it in the preview and save it. A step-by-step guide.
---

A form is a table of questions. NexusPortal uses the [XLSForm](https://xlsform.org) standard, so a form made for KoboToolbox or ODK follows the same structure, and what you learn here also applies there. The [XLSForm guide](/docs/create-an-xlsform) explains the format in detail.

If your form already exists in KoboToolbox, don't rebuild it: [connect it](/docs/connect-kobotoolbox) instead. If you have it as an Excel file, create the form as in step 1, then [upload the file](/docs/form-versions#upload-a-file). If you already have answers, you can then [import them](/docs/import-data).

## 1. Add the form to the library

In the left menu, click **+** next to **Library**, then choose **Form**.

![The types of items you can add to the library](/docs/new-item.webp)

Give it a name, and a category if you want to sort your library. Choose a name your colleagues will recognize in a long list, such as "Household survey 2026" rather than "Survey v2". Then click **Create**: the form opens on its **Form** tab.

## 2. Add your questions

Open the **Form** tab, then **Editor**. The `survey` sheet has one row per question. Three columns matter most:

| Column | What to write |
|---|---|
| `type` | The kind of answer: text, whole number, one choice, date and so on |
| `name` | A short identifier without spaces, such as `household_size` |
| `label` | The question as people will read it |

Tick **required** if the question can't be skipped.

Take a minute to choose each `name`. It is what you will see in formulas, exports and scripts. [Why question names matter](/blog/xls-form-question-name) gives examples.

## 3. Add the choices

For a question with a list of answers, set the type to `select_one` or `select_multiple`. Then:

1. Open the `choices` sheet.
2. Add one row per answer, with the same `list_name` for all the answers of a list.
3. Go back to `survey` and select that list in the `select_from_list_name` column.

![The choices of a form, grouped by list](/docs/choices.webp)

Several questions can use the same list. Country of birth and country of residence, for example, only need one list of countries.

## 4. Check it

The preview on the right shows the form as it will be filled in. Try it as a respondent would, including the unusual cases: no children in the household, an answer of "other", an empty optional field.

If something is wrong, the editor tells you what. See [Fix an error](/docs/form-editor#fix-an-error).

## 5. Save and deploy

Click **Save**. Your changes are kept as a draft, which nobody can fill in yet. To put it into use, open the versions, with the first button of the bar in the **Form** tab, and click **Deploy last version**.

![A draft version, ready to deploy](/docs/versions.webp)

You can now [share the form and collect data](/docs/collect-data). The submissions will appear in the **Data** tab.

## Next steps

- [Show questions only when they are needed](/docs/form-editor#show-a-question-only-when-it-is-needed)
- [Translate your form](/docs/translate-a-form)
