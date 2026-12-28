---
title: Create a dashboard from form data
menuTitle: Create a dashboard
description: Build a live dashboard from a form or a KoboToolbox survey with key figures, a trend, a map by region and a chart. A step-by-step guide.
---

This guide turns a form into a dashboard you can share, without a formula or an export. The example is a household survey, but the steps are the same for any form.

![A dashboard with key figures, a map, a trend and a bar chart](/docs/dashboard.webp)

## Before you start

You need a form with some submissions in your workspace. If your data is in KoboToolbox, [connect your Kobo form](/docs/connect-kobotoolbox) first.

Write down the three or four questions the dashboard must answer, such as "how many households did we reach?" or "in which regions?". Each one becomes a widget.

## 1. Create the dashboard

In the left menu, click **+** next to **Library**, then choose **Dashboard**. In the window that opens:

1. Enter a name, such as "Household survey".
2. Select the form that provides the data.
3. Click **Create**.

Before you publish, read [who can see it](/docs/publish-a-dashboard#who-can-see-it).

## 2. Add a section

Sections are the tabs at the top of the dashboard. Use them to separate topics, such as "Sample", "Needs" and "Displacement".

Click **New**, enter a name, then click **Create**.

![The section tabs of a dashboard, with the period and language below](/blog/create-survey-dashboard/toolbar.webp)

## 3. Add your first widgets

Every widget is added the same way:

1. Click **Create** and choose a type.
2. Fill in the settings in the panel on the right.
3. Enter a title and confirm it with **✓**.

![The settings of a line chart, on the right of the dashboard](/blog/create-survey-dashboard/settings.webp)

These four are enough for a first dashboard:

- **Key metric** for one number, such as the number of households. Select the **Operation**, then the **Question** if the operation needs one.
- **Line chart** for a trend. Click **New line**, select a date question such as the submission time, and set **Operation** to **count**.
- **Map (regions)** for a map. Select the question that contains the region, then the **Country**.
- **Bar chart** for a breakdown. Select a question with a list of choices, such as displacement status.

The [widgets](/docs/dashboard-widgets) page describes every type and its settings.

## 4. Arrange the page

Drag a widget by the dots in its top right corner to move it. Drag its bottom right corner to resize it. The other widgets move to make room.

Put the key figures at the top, then the map and the trend, and the detailed charts below.

## 5. Publish

Click **Publish**. When the message **Successfully published!** appears, click **Open** to see the dashboard as your readers will.

## Go further

- [Compare with a past period](/docs/dashboard-filters-and-comparison)
- [Translate it and apply your colors](/docs/dashboard-languages-and-theme)
- [Publish and share it](/docs/publish-a-dashboard)
