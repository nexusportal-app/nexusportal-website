---
title: Control access to a form with access rules
menuTitle: Access rules
description: Give access to a form by person, job, office or group, choose read, write or admin, and limit it to some submissions.
toConfirm:
  - Fix before publishing. In FormAccessService, a rule set on a form ignores the office, so a job in one office gives access to that job in every office. The form also requires a job, so an office can't be chosen alone.
---

Access is set form by form, in the **Access** tab. Each rule answers three questions: who, what they can do, and on which submissions.

When you create a form, you are its admin and nobody else has a rule. Your colleagues need one before they can see the data.

## Add a rule

![An access rule for a job, with read access to some submissions](/docs/access-rule.webp)

### 1. Who

Under **Grant access by**, choose:

| Option | Use it for |
|---|---|
| **Email** | One person |
| **Job and Office** | Everyone with a job title, everyone in an office, or a job in one office |
| **Group** | A list of people managed in your workspace |

With **Job and Office**, you can choose a job, an office or both. If you choose both, the rule only covers the people who match both: "Protection manager" and "Kharkiv" gives access to the protection managers of Kharkiv, not to the other offices.

Prefer a job, an office or a group to a person. When someone joins or leaves, you don't have to change the rules of each form.

The job and the office come from the person's profile in the workspace. See [Jobs and offices](/docs/users-and-groups#jobs-and-offices).

### 2. What they can do

Under **Access level**, choose **Read**, **Write** or **Admin**:

| | Read | Write | Admin |
|---|---|---|---|
| See the submissions, the form and its history | Yes | Yes | Yes |
| Correct answers and set a validation status | | Yes | Yes |
| Create and change [actions](/docs/actions) | | Yes | Yes |
| Delete submissions, import data | | | Yes |
| Change and deploy the form | | | Yes |
| Sync with KoboToolbox | | | Yes |
| Manage access rules, automatic emails and settings | | | Yes |

Start with the lowest level that lets people do their work. For a group, the level is set in the group itself.

### 3. Which submissions

Under **Filter**, choose a question and one or more answers. The rule then only covers the submissions with those answers. Leave it empty to give access to all of them.

Click **Confirm** to save the rule.

## When several rules concern the same person

- **Level.** The highest one applies. Someone with Read by their job and Write by their email can correct data.
- **Submissions.** The filters add up. With one rule for `mpca` and another for `nfi`, the person sees both.
- **No filter.** One rule without a filter is enough to see every submission, whatever the other rules say.

If someone sees too much, look for a rule without a filter that also covers them.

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
