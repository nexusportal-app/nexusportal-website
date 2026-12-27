---
title: "How to create a dashboard from KoboToolbox survey data"
description: "Build a live survey dashboard from a form: key figures, trends, a map by region and charts, then publish it. A step-by-step guide with NexusPortal."
date: "2026-12-27"
coverPath: "/blog/create-survey-dashboard/cover.jpg"
tags:
  - Documentation
  - KoboToolbox
author: Alexandre Annic -- Software Engineer
hidden: false
---

You have a form, submissions are coming in, and someone asks for the figures. This guide shows how to turn that form into a dashboard in NexusPortal, without a formula or an export.

The example is a household survey, but the steps are the same for any form. The first five give you a dashboard you can share. The rest of the page covers what you can add afterwards: progress indicators, comparison with a past period, translation and your own colors.

## Before you start

You need a form with some submissions in your workspace. If your data is in KoboToolbox, [connect your Kobo form](/blog/connect-kobo) first.

It also helps to write down the three or four questions the dashboard must answer, such as "how many households did we reach?" or "in which regions?". Each one becomes a widget.

## 1. Create the dashboard

In the left menu, click **+** next to **Library**, then choose **Dashboard**.

![The button to add a dashboard to the library in NexusPortal](/blog/create-survey-dashboard/library.webp)

In the window that opens:

1. Enter a name, such as "Household survey".
2. Choose who can see it. Select **Public** only if the figures can be seen outside your team.
3. Select the form that provides the data.
4. Click **Create**.

## 2. Add a section

Sections are the tabs at the top of the dashboard. Use them to separate topics, such as "Sample", "Needs" and "Displacement".

Click **New**, enter a name, then click **Create**. The new section is empty and ready for its first widget.

![The section tabs of a dashboard, with the period and language below](/blog/create-survey-dashboard/toolbar.webp)

## 3. Add your first widgets

Every widget is added the same way: click **Create**, choose a type, then fill in the settings in the panel on the right. Give it a title and confirm it with **✓**.

![Setting up a line chart in the NexusPortal dashboard builder](/blog/create-survey-dashboard/settings.webp)

These four are enough for a first dashboard.

### A key figure

Choose **Key metric** to show one number, such as the number of households. Select the **Operation**, then the **Question** if the operation needs one. You can also pick an icon.

### A trend over time

Choose the line chart, then click **New line**. Select a date question, such as the submission time, give the line a title, and set **Operation** to **count**.

Add a second line to compare two dates, for example registration and assistance. You can switch the same widget to grouped or stacked bars at any time.

### A map by region

Choose **Map (regions)**, select the question that contains the region, then select the **Country**. The regions with the most answers are the darkest.

### A chart by category

Choose the bar chart or the pie chart, then select a question with a list of choices, such as displacement status. Untick the choices you don't want to show, such as "Prefer not to say".

Bars are easier to read when there are many choices. Keep pie charts for two or three.

## 4. Arrange the page

Drag a widget by the dots in its top right corner to move it. Drag its bottom right corner to resize it. The other widgets move to make room.

Put the key figures at the top, then the map and the trend, and the detailed charts below.

## 5. Publish and share

Click **Publish**. When the message **Successfully published!** appears, click **Open** to see the dashboard as your readers will.

![The settings, theme, share and publish buttons of a dashboard](/blog/create-survey-dashboard/publish.webp)

The published dashboard is interactive. Readers can:

- change the language,
- click a region on the map to filter the whole dashboard, then remove the filter,
- click a bar in a chart to filter by that answer.

You now have a working dashboard. The next steps are optional, and you can do them in any order.

## Go further

### Show progress

Choose **Progress to target** to show a share as a percentage, such as households headed by a woman. Select the question, then two groups of answers:

- **Value**: the answers you want to count.
- **Base**: the answers you compare them with.

### Compare with a past period

A figure says more when you can see whether it goes up or down.

1. Open the dashboard settings with the gear icon and turn on **Comparison Period Offset**.
2. Go back to your section and select a progress widget or a bar chart.
3. Turn on **Show evolution**.

![A bar chart with its evolution compared with a past period](/blog/create-survey-dashboard/evolution.webp)

**Show evolution** stays greyed out until the comparison is turned on in the settings. It isn't available for pie charts.

### Cross two questions

To see age groups by gender, for example, choose the stacked bar chart that crosses two questions. Select one question for the columns and another for the rows.

If the row question is a number, such as age, click **Range** to group the values. Enter the upper limit of each range, and the next one starts after it. You can show the result as stacked bars or as a table.

### Add a disclaimer

Choose **Paragraph** to add a text, such as the source of the data or the limits of the sample. Pick a **Color** that matches the type of message, and place it at the top so that people read it before the figures.

### Translate it

If your form exists in several languages, so can your dashboard. Choose another language in the bar at the top, then select each widget and enter its title in that language. Do the same for the names of the lines and for your paragraphs.

Your readers choose their language themselves, so you don't need one copy per language.

### Apply your colors

Click the brush icon, next to the gear, to open the theme. You can change the main **Color**, the **Background Color**, the **Border Radius** and the **Elevation**, which is the shadow under the widgets. The changes are saved automatically and apply to every widget.

## Before you share it widely

- **Look for small numbers.** In a survey on protection or health, a bar with two people in a small area can be enough to identify them. Remove the widget or group the answers.
- **Check a total.** Compare one key figure with the number of submissions in your form.
- **Give the context.** Say who was surveyed and when, in a paragraph at the top.

## Try it

Start with one form and four widgets, and add the rest when someone asks for it. [Try NexusPortal for free](https://console.nexusportal.app) or [book a demo](https://www.nexusportal.app/contact).

If you are still choosing a tool, see how dashboards compare in our [comparison of KoboToolbox, ODK and NexusPortal](/blog/nexusportal-vs-odk-vs-kobotoolbox).
