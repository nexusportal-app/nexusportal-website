---
title: Import and export data
menuTitle: Import and export
description: Import submissions from Excel or CSV files into a NexusPortal form, and export your data.
draft: true
toConfirm:
  - Import. The button, the expected columns (names or labels), how dates and multiple choices are written, and what happens to rows with an error.
  - Import. Whether existing submissions can be updated by ID.
  - Import. How to import repeat groups.
  - Export. The formats, and whether the export follows the filters, the hidden columns and the language.
  - The meaning of the three buttons above the data table (file with an arrow, arrow up, arrow down).
  - Whether there is an API to read the data from another tool.
---

If your data is in Excel or CSV files, you can bring it into NexusPortal:

1. [Create a form](/docs/create-a-form) with one question per column of your file.
2. Import the file into the **Data** tab of that form.

Prepare the file first:

- Keep one header row, and one row per record.
- Remove totals, merged cells and empty rows.
- Write the same answer in the same way everywhere. "Kharkiv" and "Kharkivska" are two different values.
