---
title: Translate a form into several languages
menuTitle: Translate a form
description: Add languages to an XLSForm in NexusPortal, translate the questions and choices, and check each language in the preview.
---

One form can hold several languages. The person filling it in chooses their own, and all the answers arrive in the same table.

## Add a language

1. In the form editor, click **Translations**.
2. Click **Add**. A new line appears with a temporary name.
3. Replace that name with the language and its code, such as `French (fr)`.
4. Close the window.

![The languages of a form](/docs/translations.webp)

The bin next to a language removes it.

## Translate the texts

Each language has its own columns. After you add French, the `survey` sheet has a `label:French (fr)` column next to `label:English (en)`, and the same goes for hints and constraint messages.

Fill in:

- the labels and hints of the questions, in `survey`,
- the `constraint_message` of each rule,
- the labels of the answers, in `choices`.

![The choices of a form in English and French](/docs/choices.webp)

Only the texts are translated. The `name` of a question or an answer stays the same in every language, which is why the answers can be analysed together.

## Check the result

Choose the language at the top of the preview and go through the whole form. To find what is missing, open the funnel under a label column and sort it: the empty cells end up together.

Ask a native speaker to read it before you start collecting. A literal translation of a sensitive question can change its meaning.

## Where the translations are used

The languages of your form also appear in the [data table](/docs/data-table#read-the-answers-in-another-language) and in your [dashboards](/docs/dashboard-languages-and-theme).
