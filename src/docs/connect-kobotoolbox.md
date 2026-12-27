---
title: Connect KoboToolbox forms to NexusPortal
menuTitle: Connect your Kobo forms
description: Connect your KoboToolbox forms to NexusPortal without any migration and keep submissions in sync both ways. A step-by-step guide.
toConfirm:
  - The permission your Kobo account needs on the form. The code creates a webhook in the Kobo form and edits submissions, which suggests Manage project, but this has to be tested.
---

If your data is in KoboToolbox, you can use it in NexusPortal without moving it. Your team keeps collecting as before, and changes go both ways: an update made in one tool is copied to the other.

You need a KoboToolbox account that has access to the form.

## 1. Add a Kobo form

In the left menu, click **+** next to **Library**.

![The button to add an item to the library](/docs/kobo-1.webp)

Choose **Kobo Form**, then **Add new Kobo account**. If you have already added an account, select it and go to step 3.

![Choosing Kobo Form, then adding an account](/docs/kobo-2.webp)

## 2. Enter your account

![The window to add a Kobo account](/docs/kobo-3.webp)

1. Choose the **server** where your account is. **Global** is `kf.kobotoolbox.org` and **EU** is the European server. If your organization has its own server, choose **Custom** and enter its two addresses.
2. Paste your **API token**. The link above the field opens the page of your Kobo account that shows it.
3. Give the account a **name**, so that your colleagues recognize it.
4. Click **Test connection**. When you see "Connection successful", click **Save**.

> [!WARNING]
> An API token gives access to the data of your Kobo account. Don't send it by email or chat.

## 3. Choose your forms

Select the forms you want to connect. Only forms deployed in KoboToolbox can be added. Each one appears in the library with a cloud icon.

## 4. Import the submissions

Open the form and click **Sync** in the **Data** tab. The first time, this imports all the existing submissions. After that, new ones [arrive by themselves](/docs/kobotoolbox-sync).

![The Sync button of a form connected to KoboToolbox](/docs/kobo-4.webp)

You can now filter, validate and correct the data as with any other form.

![Validating the submissions of a Kobo form in NexusPortal](/docs/kobo-5.webp)

## If the connection test fails

- **Check the server.** An account created on the EU server doesn't exist on the global one.
- **Check the token.** Copy it again, without a space at the beginning or the end.
- **Check a custom address.** NexusPortal needs both addresses of the server: KC (API v1) and KF (API v2).

## Next steps

- [How synchronization works](/docs/kobotoolbox-sync)
- [Create a dashboard](/docs/create-a-dashboard) from your Kobo form
