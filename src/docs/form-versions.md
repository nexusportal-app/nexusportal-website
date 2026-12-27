---
title: Upload an XLSForm and manage form versions
menuTitle: Upload and versions
description: Upload an .xlsx form to NexusPortal, read the warnings, compare it with the current version, then deploy the new version when it is ready.
toConfirm:
  - Upload, step 2. Whether an error (not a warning) blocks the Next button.
  - Upload, step 4. Where the message can be read afterwards. It isn't visible in the Versions screenshot.
  - Deploy. What happens to existing submissions when a question was removed or renamed.
  - Versions. Whether you can go back to an earlier version.
  - The Share button seen in an older screenshot is no longer in the bar. Whether it still exists, and where.
---

If you prefer to write your form in Excel, or already have an XLSForm file, you can upload it. NexusPortal checks the file, shows what changes, and keeps it as a draft until you deploy it.

Open your form in the library, then its **Form** tab. The bar at the top has five buttons, from left to right: versions, upload, download, [editor](/docs/form-editor) and view.

## Upload a file

Click the upload button, the arrow pointing up. **Import XLS file** opens and guides you through four steps.

### 1. Select the file

Drop your file in the box, or click the box to choose it. The formats accepted are `.xlsx` and `.xls`.

![Step 1, the box where you drop the XLSForm file](/docs/upload-1-select.webp)

### 2. Read the warnings

NexusPortal checks the file. **Ok with warnings** means that the form works, but that something could be improved. You can click **Next** and continue, or correct your file and select it again with **Previous**.

![Step 2, a form accepted with two warnings](/docs/upload-2-validate.webp)

The two warnings in this example are common:

| Warning | How to fix it |
|---|---|
| Repeat has no label | Fill in the `label` of the `begin_repeat` row. The message gives the row number. |
| Language declarations do not contain valid machine-readable codes | Use the standard language code, in lowercase: `label::English (en)`, `label::Ukrainian (uk)`. |

### 3. Check the changes

**Differences** compares your file with the current form. Lines removed from the form are in red, with a minus sign.

![Step 3, a text question removed from the form](/docs/upload-3-changes.webp)

Here, the question `no_allowance_other` is removed. Look for questions you didn't mean to touch: this is where you notice that you started from an old copy of the file.

If everything is as expected, click **Next** to add a message, or **Submit** to finish now.

### 4. Submit

Write a short message that says what changed and why, such as "Removing irrelevant text question". It is optional. Then click **Submit**.

![Step 4, the optional message](/docs/upload-4-submit.webp)

## Deploy the new version

The versions button, the first one in the bar, lists all the versions of the form, with the most recent at the top.

![Version 2 is a draft, version 1 is live](/docs/versions.webp)

- **Live** is the version in use.
- **Draft** is a version that isn't deployed yet.

After an upload, the new version is a draft and the previous one stays live. When you are ready, click **Deploy last version**.

Each submission keeps the version it was filled in with. You can see it in the **Version** column of the [data table](/docs/data-table).

## Download the form

The download button, the arrow pointing down, saves the form as a file. Download it before you make changes in Excel, so that you start from the current version.
