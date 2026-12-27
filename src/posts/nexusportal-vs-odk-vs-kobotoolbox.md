---
title: "KoboToolbox vs ODK vs NexusPortal: 2026 comparison"
description: "Looking for a KoboToolbox alternative? Compare KoboToolbox, ODK and NexusPortal on data collection, permissions, dashboards and pricing."
date: "2026-12-26"
coverPath: "/blog/nexusportal-vs-odk-vs-kobotoolbox/cover.jpg"
tags:
  - KoboToolbox
author: Alexandre Annic -- Software Engineer
hidden: false
---

If you are looking for a KoboToolbox alternative, or hesitating between KoboToolbox and ODK, this comparison is for you. ODK, KoboToolbox and NexusPortal all work with forms and submissions, so they often end up in the same shortlist. But they don't put their effort in the same place:

- **ODK** is strongest at collecting data in the field, including long-term follow-up of the same people or places.
- **KoboToolbox** makes collection easy to start, and is free for nonprofits up to 5,000 submissions per month.
- **NexusPortal** focuses on what happens after collection: merging forms, controlling who sees what, and reporting.

> [!NOTE]
> We build NexusPortal, so we are not neutral. Facts about ODK and KoboToolbox come from their own websites and documentation, checked on 26 December 2026 and linked below. Prices change, so check them before you decide.

## Comparison table

| | NexusPortal | ODK | KoboToolbox |
|---|---|---|---|
| **Best for** | Managing and reporting on data from many forms | Demanding field collection and follow-up over time | Starting surveys quickly on a small budget |
| **XLSForm** | Yes, with a live editor | Yes | Yes, plus a form builder and question library |
| **Offline collection** | Yes | Yes | Yes |
| **Follow-up across forms** | Combine and transform data from several forms | Entities: shared records that forms can create and update, even offline | Dynamic data attachments: one form reads data from another |
| **Dashboards** | Built-in drag-and-drop builder: real time, responsive, customizable | No | No |
| **Repeat groups (`begin_repeat`)** | Own table, or shown in the main table as rows, columns or a single cell | Separate linked tables, in the export or data feed | Comma-separated in the main table, separate sheets in the Excel export |
| **Automatic emails** | Built in, with conditions and answers in the message | No | No |
| **Who you give access to** | A person, a job title, an office or a group | A person, with a role in each project | A person, project by project |
| **What they can do** | Read, write or admin, per form | Manager, viewer or data collector, per project | 8 permissions per project, such as view, edit, validate or delete |
| **Access to part of a form's data** | By the answers to a question, for a person, job, office or group | Not for submissions | Per person, by submitter or by one answer |
| **Change history** | Yes | Yes, per submission | No |
| **Works with KoboToolbox** | Two-way connection | No | - |
| **Hosting** | Finland (Hetzner) | US, EU or India, or your own server | Global or EU server, or a private server |
| **Free option** | 500 submissions/month, 5 GB | No | 5,000 submissions/month, 1 GB, nonprofits only |
| **First paid plan** | $150/month | $249/month, or $199/month billed yearly | $159/month for nonprofits, or $129/month billed yearly |

## Data collection

If your main difficulty is collecting data in places with poor connectivity, start with ODK or KoboToolbox. Both work offline, both use the XLSForm standard, and both have years of field use behind them.

ODK stands out when you visit the same household, patient or water point several times. Its [Entities](https://docs.getodk.org/entities-intro/) are shared records that several forms can read and update. On one device, this works even offline. Other devices get the changes once the data has been sent and downloaded again.

KoboToolbox can also link forms, with [dynamic data attachments](https://github.com/kobotoolbox/docs/blob/master/source/dynamic_data_attachment.md). One form reads answers from another, but it needs a connection to refresh them and can't read directly from repeat groups.

NexusPortal lets you build forms and collect data too. Its [XLSForm editor](https://xlsform.nexusportal.app) shows errors as you type, instead of after an upload.

## Managing data after collection

One form with one team is manageable in any of these tools. It gets harder when an activity is spread over ten forms, each with several versions.

With ODK, you review, comment on and edit submissions in [ODK Central](https://docs.getodk.org/central-submissions/), then analyse them in another tool. With KoboToolbox, you can edit in bulk, then export or connect Excel or Power BI. That connection has limits: [CSV exports leave out repeat groups, and renaming a question can break the refresh](https://support.kobotoolbox.org/connect_excel_powerbi.html).

This is the problem NexusPortal was built for. It started inside the Danish Refugee Council's Ukraine mission, where a team of two brought more than 200 inconsistent Kobo forms into one database. Transformations run inside the platform, so nobody has to export and rebuild the same file every month.

## Repeat groups

A household survey often uses `begin_repeat` to record each member of the household. One submission then holds several people, and that doesn't fit in a normal table.

- **ODK** exports [one linked file per repeat](https://docs.getodk.org/central-submissions/). Its [data feed](https://docs.getodk.org/central-api-odata-endpoints/) also provides one table per repeat. This is clean, but you join the tables yourself in Excel, Power BI or R.
- **KoboToolbox** shows repeat answers in its data table, [separated by commas in one cell per question](https://support.kobotoolbox.org/managing_repeat_groups.html). You can open a submission to see and edit each person. Bulk editing and reports don't work on repeat groups, and only the Excel export includes them, on separate sheets.
- **NexusPortal** gives each repeat group its own table. In the main table, you can also choose how to show it: one row per person, extra columns, or everything in one cell. You can then filter on a person's age or disability without exporting anything.

![Choosing how to show household members in NexusPortal](/blog/nexusportal-vs-odk-vs-kobotoolbox/repeat.webp)

## Automatic emails

Typical examples are confirming a registration, or alerting a protection officer when an urgent case comes in.

- **ODK** has no email notification that we could find in its documentation. On its forum, the suggested ways are [Zapier or a script](https://forum.getodk.org/t/feature-send-notification-on-new-submission/47017).
- **KoboToolbox** can [send each new submission to another service](https://support.kobotoolbox.org/rest_services.html), such as Power Automate, which then sends the email. Edits to existing submissions don't trigger it.
- **NexusPortal** has emails built in, with a paid plan. For each form, you write the message, insert answers from the submission, and choose when it is sent, for example on a new submission or an update. You can add conditions, and send it to a fixed address or to one given in the form.

![Setting up an automatic email in NexusPortal](/blog/nexusportal-vs-odk-vs-kobotoolbox/email.webp)

## Dashboards and reports

KoboToolbox includes [charts and simple statistics](https://support.kobotoolbox.org/creating_custom_reports.html), with grouping by a question. You choose the questions, the chart type and the colours. They are good for monitoring one survey, but they [can't show repeat groups](https://support.kobotoolbox.org/managing_repeat_groups.html), and the documentation recommends external tools for deeper analysis.

ODK provides a live data feed for Excel, Power BI or R. If you already have a Power BI specialist, this may be all you need.

With both, a full dashboard usually means a second tool, with its own connection, refresh schedule and access rights to maintain. With Power BI Pro, for example, a published report can refresh on schedule [up to eight times a day](https://support.kobotoolbox.org/connect_excel_powerbi.html).

**NexusPortal** has a dashboard builder in the same place as the data:

- **Easy to build.** Add a chart, pick a question, then drag and resize it on the page. There is no formula to write and no export to prepare, so a first dashboard takes minutes. See [how to create a dashboard](/docs/create-a-dashboard).
- **Always up to date.** Charts read the live data, so new submissions and corrections show up without a refresh to schedule.
- **Responsive.** The layout adapts to computers, tablets and phones, so a field coordinator can check the figures on the move. You don't build a separate mobile version.
- **Customizable.** Combine key figures, line charts, breakdowns, tables and maps. Set the titles, colours and filters of each chart, and organise a dashboard into several pages.
- **Made for sharing.** Readers can change the period and the language themselves, so you don't need one copy per month or per language. Each chart can be shown full screen or downloaded.

![Building a dashboard in NexusPortal](/blog/nexusportal-vs-odk-vs-kobotoolbox/dashboard.webp)

Power BI still goes further for advanced data modelling. But for following activities, targets and donor indicators, many teams won't need a separate tool.

## Permissions

This matters most for protection and case management, where team A must not see team B's cases. There are three questions to ask: who gets access, what they can do, and which submissions they see.

**ODK** gives each person [a role in each project](https://docs.getodk.org/central-users/): manager, viewer or data collector. Mobile users can be limited to certain forms, and to certain Entities, for example those of their region. But a viewer sees every submission in the project. To separate two teams' submissions, you need two projects.

**KoboToolbox** is more precise. You share a project with one person at a time, or copy the sharing settings of another project, and choose from [8 permissions](https://support.kobotoolbox.org/managing_permissions.html), such as viewing, editing, validating or deleting. You can also limit someone to submissions sent by certain users, or to those with one given answer, such as `office = kharkiv`. The limits appear as teams grow:

- Multiple conditions aren't supported. The workaround is to add a calculated field to the form.
- Conditions can't look inside repeat groups.
- The [Teams feature](https://support.kobotoolbox.org/team_management_feature.html) centralises project ownership, but projects are still shared person by person.

**NexusPortal** lets you write a rule once for everyone it concerns. Each rule has three parts:

1. **Who:** a person, a job title, an office, a job in a given office, or a group.
2. **What they can do:** read, write or admin.
3. **Which submissions:** all of them, or only those with certain answers to a question.

For example: "Protection managers can read this form, but only cash (`mpca`) and relief item (`nfi`) submissions."

![Creating an access rule in NexusPortal](/blog/nexusportal-vs-odk-vs-kobotoolbox/access.webp)

The difference shows when people move. Jobs and offices come from your organisation's accounts, such as Microsoft 365. When someone joins, changes role or leaves, their access follows, and nobody has to go through every form to update it.

## Hosting

ODK and KoboToolbox are open source, so you can run either on your own server. That is a real advantage if your organisation or a government requires data to stay in a given country, as long as someone can maintain the server.

NexusPortal is hosted by Hetzner, a German provider, with servers in Finland.

## Pricing

Monthly prices in US dollars, when paying month by month. Submissions are per month.

| | Free | Entry | Higher volume | Large organisations |
|---|---|---|---|---|
| **[NexusPortal](https://www.nexusportal.app/pricing)** | 500 submissions, 5 GB | $150: 5,000 submissions | $300: 25,000 submissions | Contact us |
| **[ODK Cloud](https://getodk.org/#pricing)** | - | $249: 10,000 submissions, 1 active project | $599: 25,000 submissions, 1 active project | Custom |
| **[KoboToolbox](https://www.kobotoolbox.org/pricing)** (nonprofit) | 5,000 submissions, 1 GB | $159: 25,000 submissions | $289: 50,000 submissions, 1 team | Contact them |

Some details behind the numbers:

- **For collection alone, KoboToolbox is the cheapest hosted option** for a nonprofit. Companies and personal users have separate, paid plans.
- **Paying yearly is cheaper with ODK and KoboToolbox.** ODK Cloud drops to $199 and $499 per month, and KoboToolbox to $129 and $249 for nonprofits.
- **ODK's Entities and API access** start with the higher ODK Cloud plan, at $599 per month or $499 billed yearly.
- **Hosting ODK yourself has a cost too.** There is no subscription, but you pay for the server and [the time to maintain it](https://docs.getodk.org/central-setup/), and you need someone with Linux administration skills.
- **NexusPortal's free plan has every feature except automatic emails**, which start with the $150 plan. Dashboards, permissions and the Kobo connection are included. A plan covers one workspace, meaning one mission or project.

## Which one should you choose?

**Choose ODK if** you follow the same people or places over time, work offline a lot, or want to host the tool yourself.

**Choose KoboToolbox if** you are a nonprofit that needs to launch surveys quickly, with simple reporting and little or no budget.

**Choose NexusPortal if** collection already works, but your team loses days on Excel files, mismatched figures, dashboards to rebuild and access requests, or needs strict rules on who sees which data.

You may not have to choose. If you already use KoboToolbox, you can keep collecting with it and [connect your forms to NexusPortal](/docs/connect-kobotoolbox) to manage, share and report on the data, without a migration.

You can [try NexusPortal for free](https://console.nexusportal.app) or [book a demo](https://www.nexusportal.app/contact).
