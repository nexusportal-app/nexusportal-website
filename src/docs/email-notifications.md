---
title: Set up automatic email notifications for a form
menuTitle: Set up notifications
description: Send an email when a form is submitted or updated. Choose the trigger, add conditions, insert answers in the message and turn it on.
---

A form can send emails by itself, for example to confirm a registration, to tell a team that a submission is waiting, or to warn someone that their information has changed.

You write the message once, choose when it is sent and who receives it. One form can have several notifications.

> [!NOTE]
> Automatic emails are available in the paid plans, starting with Mission. See [Plans and limits](/docs/plans-and-limits).

## 1. Open the notifications

Open your form's **Settings** and scroll to **Automatic notifications**. This section lists the emails already set up, with their recipient, their subject and the start of the message.

![The automatic notifications of a form](/blog/automatic-email-notifications/list.webp)

Click **Create** to add one, or the pencil to edit an existing one.

## 2. Choose when the email is sent

The menu at the top sets the event that sends the email. You can select both for the same email.

| Event | When the email is sent |
|---|---|
| **On new submission** | Someone submits the form in NexusPortal |
| **On submission updated** | Someone changes an answer in NexusPortal. A new validation status doesn't count |

> [!NOTE]
> For a form connected to KoboToolbox, new submissions don't send these emails. Only the changes made in NexusPortal do.

![The settings of a notification: active, event and condition](/blog/automatic-email-notifications/settings.webp)

If the message is different for a new submission and for an update, create two notifications.

## 3. Add a condition

By default, the email is sent for every submission. To limit it, click the filter field next to the event, then choose a question and the answers that should send the email.

![Sending an email only when the displacement status is IDP](/blog/automatic-email-notifications/condition.webp)

Here, the email is only sent when the person answers that they are internally displaced. For an update, the email is sent when that answer is the one being changed. The fewer unnecessary emails people get, the more likely they are to read the important ones.

## 4. Choose who receives it

Click **+** in the **To** field. There are two options:

- **Enter email manually** always sends to the same address, such as `notifications@my.ngo`. Use it to tell a team.
- **Use email from submission** sends to the address given in the form. Choose the question that asks for it.

![Choosing between a fixed address and an address from the submission](/blog/automatic-email-notifications/recipient.webp)

If the answer is not a valid email address, it is ignored. You can also add people in **Cc** and **Bcc**.

## 5. Write the message

Write the subject and the message as in any email, with bold, italics, lists and links. To insert an answer, use the **@** button. It appears as a tag, such as `@@firstname`, and is replaced by the real answer when the email is sent.

![Writing an automatic email with answers from the submission](/blog/automatic-email-notifications/message.webp)

It also works in the subject. Type `@@` and pick from the list, which includes details about the submission, such as its ID, its validation status or who submitted it.

![Inserting an answer in the subject of an email](/blog/automatic-email-notifications/answers.webp)

The emails come from `notifications@nexusportal.app`. If your organization filters its emails strictly, ask your IT team to accept this address.

## 6. Test it, then turn it on

The **Active** switch turns the notification on or off. Turn it off to pause an email without losing its text.

Before using it with real people, put your own address in the **To** field, submit a test entry, and read the email you receive.

## Keep personal data out of emails

An email can be forwarded, and it stays in the inbox after access to the form has been removed. For sensitive data, such as protection cases:

- Send the reference of the submission, not the details of the case. The recipient can then open it in NexusPortal, where [access rules](/docs/access-rules) apply.
- Prefer named recipients to large mailing lists.
- Check the address question in your form. An address with a typing mistake can still be valid, and belong to a stranger.

## If an email doesn't arrive

1. Check that the notification is **Active**.
2. Check the event: an update doesn't send an email set for new submissions only.
3. Check the condition against the answers of the submission.
4. Check that the notification has a subject and a message.
5. Check the address in the submission, then the spam folder.
