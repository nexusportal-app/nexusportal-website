---
title: Control access to a form with access rules
menuTitle: Access rules
description: Give access to a form by person, job, office or group, choose read, write or admin, and limit it to some submissions.
toConfirm:
  - What Read, Write and Admin allow exactly (editing the form, deleting, managing access, seeing the history).
  - Who has access to a new form before any rule is added.
  - What happens when several rules concern the same person. Are they added together?
  - Whether access follows a change of job or office automatically, and how long it takes.
  - Whether Job and Office need Microsoft 365, or also work with Google accounts.
---

Access is set form by form, in the **Access** tab. Each rule answers three questions: who, what they can do, and on which submissions.

## Add a rule

![An access rule for a job, with read access to some submissions](/docs/access-rule.webp)

### 1. Who

Under **Grant access by**, choose:

| Option | Use it for |
|---|---|
| **Email** | One person |
| **Job and Office** | Everyone with a job title, everyone in an office, or a job in a given office |
| **Group** | A list of people managed in your workspace |

Prefer a job, an office or a group to a person. When someone joins or leaves, you don't have to change the rules of each form.

### 2. What they can do

Under **Access level**, choose **Read**, **Write** or **Admin**:

- **Read** lets people see the submissions.
- **Write** also lets them change the submissions.
- **Admin** also lets them manage the form.

Start with the lowest level that lets people do their work.

### 3. Which submissions

Under **Filter**, choose a question and one or more answers. The rule then only covers the submissions with those answers. Leave it empty to give access to all of them.

Click **Confirm** to save the rule.

## Examples

| Need | Who | Level | Filter |
|---|---|---|---|
| Protection managers only see cash and relief items | Job: Protection manager | Read | `program`: `mpca`, `nfi` |
| Each office only corrects its own data | Office: Kharkiv | Write | `office`: `kharkiv` |
| An external partner follows one project | Email of the partner | Read | `project`: `partner_a` |

For the second example, create one rule per office.

## Prepare your form

A filter needs a question to work on. If you want to separate data by office or by partner, add that question to the form before you start collecting, make it required, and use a list of choices. With a free text, "Kharkiv" and "kharkiv office" are two different answers.

## Check a rule

Ask one of the people concerned to open the form and tell you how many submissions they see. Compare this number with yours, after filtering the [data table](/docs/data-table) in the same way.
