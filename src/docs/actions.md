---
title: Write an action to transform submissions
menuTitle: Write an action
description: Write a short TypeScript action that maps the submissions of a form to a unified database, with autocompletion, checks and logs.
---

An action turns the submissions of one form into rows of a [unified database](/docs/unified-database). It is a short script in TypeScript. If nobody in your team writes code, [contact us](/contact) and we will help you.

![An action in the editor, with the list of questions suggested](/docs/action.webp)

## Create an action

1. Open your unified database and go to the **Action** tab.
2. Click **Create an action**, give it a name and choose the source form. Create one action per form.
3. Write the `formula` function in `action.ts`.
4. Click **Save**, then turn the action on with its switch.

An action that contains an error doesn't run. Correct what the editor underlines first.

## The formula function

It receives one submission and returns the matching row:

```ts
export const formula: Formula = async (submission): Promise<Out.Type | Out.Type[]> => {
  return {
    survey: 'Rapid Response',
    oblast: submission.answers.oblast,
    donor: submission.answers.donor === 'bhab' ? 'bha' : submission.answers.donor,
  }
}
```

- `submission.answers` contains the answers, by question name.
- The object you return contains the columns of the database.
- To create several rows from one submission, return a list.
- To leave a submission out of the database, return nothing.

In this example, the form uses `bhab` for a donor that the database calls `bha`, so the action replaces it.

## The other files

`input.ts`, `output.ts` and `meta.ts` are read-only. NexusPortal generates them from your forms:

- **Input** describes the questions and choices of the source form.
- **Output** describes the columns of the database.

Thanks to them, the editor suggests the names as you type and underlines mistakes, such as a question that doesn't exist or a choice that isn't in the list.

## Translate a list of values

When two forms use different choices for the same thing, write a small function:

```ts
function getSector(program: In.Choice<'program'>): Out.Choice<'sector'> {
  switch (program) {
    case 'mpca':
      return 'cash'
    case 'nfi':
      return 'relief_items'
    case 'esk':
      return 'shelter'
  }
}
```

If someone adds a program to the form later, the editor shows that this case is missing.

## When an action runs

An action runs by itself on each **new** submission of its source form. It doesn't run again when a submission is corrected or deleted afterwards.

To apply these changes, or after you corrected an action, click **Re-build**. It deletes the rows of the database, then runs every action again on all the submissions. You need Admin access.

> [!WARNING]
> **Re-build** replaces everything. If you corrected rows in the database itself, those corrections are lost. Correct the source form instead.

## Limits

An action only works with the submission it receives. It can't call another website or load an external library, and it must finish within a few seconds.

## When the source form changes

Open the action after each new version of the source form. `input.ts` follows the form, so the editor underlines a question that was renamed or a new choice that isn't handled. Correct it, save, then click **Re-build**.

## Check the result

- **Executions** lists the runs.
- **Logs** shows the errors, with the submission that caused each one.

Turn an action off with its switch to stop it without deleting your work.
