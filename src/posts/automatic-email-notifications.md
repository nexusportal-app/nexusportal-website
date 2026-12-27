---
title: "Automatic email notifications for form submissions: how to set them up"
description: "Send an email when a form is submitted or updated: choose the trigger, add conditions, insert answers in the message. A step-by-step guide with NexusPortal."
date: "2026-12-27"
coverPath: "/blog/automatic-email-notifications/cover.jpg"
tags:
  - Documentation
author: Alexandre Annic -- Software Engineer
hidden: false
---

A form is submitted, and someone needs to know: the person who registered, the case worker, or the team that takes over. If nobody is told, they find out the next time they open the data.

In NexusPortal, each form can send these emails by itself. You write the message once, choose when it is sent and who receives it, and insert answers from the submission in the text. This guide goes through each step.

## What you can use them for

- **Confirm a registration** to the person who filled in the form, with their reference number.
- **Tell a team** that a new submission is waiting for them.
- **Tell someone their information has changed**, so they can report a mistake.

Each of these is a separate notification, and one form can have several.

## 1. Open the notifications of your form

Open your form and go to **Automatic notifications**. The page lists the emails already set up, with their recipient, their subject and the start of the message.

![The automatic notifications of a form in NexusPortal](/blog/automatic-email-notifications/list.webp)

Click **Create** to add one, or the pencil to edit an existing one.

## 2. Choose when the email is sent

The menu at the top sets the event that sends the email, such as a new submission or an update to an existing one. You can select more than one event for the same email.

![The settings of a notification: active, event and condition](/blog/automatic-email-notifications/settings.webp)

If the message is different for a new submission and for an update, create two notifications. "Your registration is complete" and "Your information has been updated" are easier to understand than one text that tries to cover both.

## 3. Add a condition

By default, the email is sent for every submission. The filter field, next to the event, limits it to the submissions that match a condition.

For example, a protection team may only want an email when a case is marked as urgent. The fewer unnecessary emails people get, the more likely they are to read the important ones.

## 4. Choose who receives it

In the **To** field, you can use:

- **A fixed address**, such as `notifications@my.ngo`, to tell a team.
- **An answer from the form**, such as `@@person`, to write to the address given in the submission.

You can also add people in **Cc** and **Bcc**.

## 5. Write the message

Write the subject and the message as in any email, with bold, italics, lists and links. To insert an answer, use the **@** button. It appears as a tag, such as `@@firstname`, and is replaced by the real answer when the email is sent.

![Writing an automatic email with answers from the submission in NexusPortal](/blog/automatic-email-notifications/message.webp)

In this example, `@@firstname` makes the email personal, and `@@uuid` gives the person a reference to quote if they contact you.

## 6. Turn it on

The **Active** switch turns the notification on or off. Turn it off to pause an email without losing its text.

Before using it with real people, put your own address in the **To** field, submit a test entry, and read the email you receive.

## Keep personal data out of emails

An email can be forwarded, and it stays in the inbox after access to the form has been removed. For sensitive data, such as protection cases:

- Send the reference of the submission, not the details of the case. The recipient can then open it in NexusPortal, where access rules apply.
- Prefer named recipients to large mailing lists.
- Check the address question in your form. A typing mistake sends the email to a stranger.

## What about KoboToolbox?

KoboToolbox can [send each new submission to another service](https://support.kobotoolbox.org/rest_services.html), which can then send an email. You need to set up and maintain that service, and edits to existing submissions don't trigger it.

You can also [connect your KoboToolbox forms to NexusPortal](/blog/connect-kobo) and manage the data there. For the other differences, see our [comparison of KoboToolbox, ODK and NexusPortal](/blog/nexusportal-vs-odk-vs-kobotoolbox).

## Try it

Automatic emails are set up form by form, so you can start with one form and one message. [Try NexusPortal for free](https://console.nexusportal.app) or [book a demo](https://www.nexusportal.app/contact).
