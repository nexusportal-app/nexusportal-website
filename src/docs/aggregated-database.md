---
title: Summarize data in an aggregated database
menuTitle: Aggregated database
description: Group submissions by month, region or donor and calculate totals for a donor or cluster report, in a table you can filter and export.
toConfirm:
  - "Re-build. The app says it resets the data, but for an aggregated database the code adds the new rows without deleting the old ones. Once fixed, remove the step that deletes the rows."
---

An **aggregated database** has one row per group. Where a [unified database](/docs/unified-database) has one row per submission, an aggregated database has, for example, one row per month, region and donor, with the totals.

Use it for reports that always have the same shape, such as a monthly report to a cluster.

## Before you start

- **Choose one source.** An aggregated database reads one form or one database. To summarize several forms, build a [unified database](/docs/unified-database) first and use it as the source.
- **List the columns of your report.** Separate those that describe the group, such as the month, from those that are calculated, such as the number of women.

It takes a few lines of code, as for an [action](/docs/actions). If nobody in your team writes code, [contact us](/contact).

## 1. Create it

1. In the left menu, click **+** next to **Library**, then choose **Aggregated database**.
2. Give it a name and click **Create**.
3. In its **Form** tab, add one row per column of your report. Save, then deploy the version.

## 2. Choose the groups

1. Open the **Action** tab. Under **Group rows by**, choose the source of the data.
2. Select the questions that define a group, such as `period`, `oblast` and `donor`.
3. Click **Submit**.

The submissions with the same answers to these questions go into the same row.

## 3. Write the calculation

Under **Compute groups**, write a function that receives the submissions of one group, followed by the value of each question you selected. It returns the row of your report:

```ts
export const formula: Formula = async (groupedSubmissions, period, oblast, donor): Promise<Out.Type | Out.Type[]> => {
  const persons = groupedSubmissions.flatMap(s => s.answers.persons ?? [])
  return {
    period,
    oblast,
    donor,
    households: groupedSubmissions.length,
    girls: persons.filter(p => p.age < 18 && p.gender === 'female').length,
    boys: persons.filter(p => p.age < 18 && p.gender === 'male').length,
  }
}
```

Here, `persons` is the repeat group with the household members. The editor suggests the names and underlines mistakes, as for any [action](/docs/actions#the-other-files). Click **Save** when nothing is underlined.

## 4. Calculate

An aggregated database isn't updated by itself. Calculate it again each time you prepare a report:

1. In the **Data** tab, select the rows of the previous calculation and delete them.
2. In the **Action** tab, click **Re-build**.
3. Go back to the **Data** tab to see the result.

You need Admin access. With many submissions, it can take a few minutes.

## Use the result

The result has the same tabs as a form. You can filter it, [export it](/docs/export-data) to send your report, or build a [dashboard](/docs/create-a-dashboard) from it.

## Check your totals

Add up one calculated column, such as the number of households, and compare it with the number of submissions in the source. If the total is twice as high, the rows of the previous calculation are still there.
