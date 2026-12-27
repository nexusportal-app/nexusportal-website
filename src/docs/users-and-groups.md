---
title: Manage users and groups
menuTitle: Users and groups
description: Invite people to a NexusPortal workspace, choose their level of access, fill in their job and office, and organize them in groups.
---

Users and groups belong to a [workspace](/docs/sign-in-and-workspaces). To manage them, click **Settings** in the left menu. There is no limit on their number.

## Two levels of access

A person has a level in the workspace, and a separate one in each form. This table is about the workspace:

| | Read | Write | Admin |
|---|---|---|---|
| See the users and the groups | Yes | Yes | Yes |
| Create forms, databases and dashboards | | Yes | Yes |
| Manage groups | | Yes | Yes |
| Invite people and change their level | | | Yes |
| Manage Kobo accounts and the workspace itself | | | Yes |

For the forms, see [Access rules](/docs/access-rules). Someone who joins the workspace with **Read** doesn't see the data of a form until a rule gives them access.

## Invite someone

1. In **Settings**, open **Users** and click **Add user**.
2. Enter their email address and choose their level.
3. Tell them that they are invited. NexusPortal doesn't send an email.

The person signs in at [console.nexusportal.app](https://console.nexusportal.app) with that address, then clicks **Accept** on the first page.

> [!TIP]
> Use the address of their Microsoft or Google account. With another address, such as an alias, they won't see the invitation.

## Jobs and offices

The job lets you give access to everyone who has the same one, instead of naming each person.

- **Microsoft accounts.** The job title comes from the Microsoft profile, and is read each time the person signs in.
- **Google accounts.** Google doesn't give a job title. Enter it yourself.
- **Office.** Neither of them gives it. Enter it yourself.

To fill them in, select the cells of the **Job** or **Location** column in the table of users, then choose the value in the bar above. You can change several people at once. A job entered this way replaces the one from Microsoft.

Write each job in the same way for everyone. "Protection manager" and "Protection officer" are two different jobs for an access rule.

## Groups

A group is a list of people. Use one when a job title isn't enough, for example for a working group with people from several teams, or for one office.

1. In **Settings**, open **Group** and click **Create**. Enter a name and a description.
2. Click **+** in the group to add members, by email or by job and office.
3. Choose their level of access. It applies to every form where you use the group.
4. In the [access rules](/docs/access-rules) of each form, choose **Group**.

Give all the members of a group the same level. If some only read and others correct the data, create two groups.

When someone joins the team, add them to the group. They get access to all its forms at once.

## When someone leaves

1. Remove them from the table of users. They can no longer open the workspace.
2. Remove the access rules and the group members that name their email address.

If their Microsoft or Google account is closed, they can no longer sign in either.
