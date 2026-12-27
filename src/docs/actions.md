---
title: Write an action to transform submissions
menuTitle: Write an action
description: Write a short TypeScript action that maps the submissions of a form to a unified database, with autocompletion, checks and logs.
toConfirm:
  - Whether the libraries and network calls are limited in an action, and the maximum duration.
  - What "Re-run all actions" does to existing rows (replace or add).
  - What an author must do when a source form changes.
  - Whether non-technical users have another way than code.
---

An action turns the submissions of one form into rows of a [unified database](/docs/unified-database). It is a short script in TypeScript. If nobody in your team writes code, [contact us](/contact) and we will help you.

![An action in the editor, with the list of questions suggested](/docs/action.webp)

## Create an action

1. Open your unified database and go to the **Action** tab.
2. Click **Create an action**, give it a name and choose the source form. Create one action per form.
3. Write the `transform` function in `action.ts`.
4. Click **Save**, then turn the action on with its switch.

## The transform function

It receives one submission and returns the matching row:

```ts
export async function transform(submission: Submission<Input.Type>): Promise<Output.Type | Output.Type[]> {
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

In this example, the form uses `bhab` for a donor that the database calls `bha`, so the action replaces it.

## The other files

`input.ts`, `output.ts` and `meta.ts` are read-only. NexusPortal generates them from your forms:

- **Input** describes the questions and choices of the source form.
- **Output** describes the columns of the database.

Thanks to them, the editor suggests the names as you type and underlines mistakes, such as a question that doesn't exist or a choice that isn't in the list.

## Translate a list of values

When two forms use different choices for the same thing, write a small function:

```ts
function getSector(program: Input.Choice<'program'>): Output.Choice<'sector'> {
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

## Run it and check it

- **Re-run all actions** processes the submissions again, for example after you corrected an action.
- **Executions** lists the runs.
- **Logs** shows the errors, with the submission that caused each one.

Turn an action off with its switch to stop it without deleting your work.
