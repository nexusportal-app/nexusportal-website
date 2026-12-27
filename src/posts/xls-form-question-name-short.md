---
title: "XLSForm question's name matter"
date: "2026-09-30"
coverPath: "/blog/xls-form-question-name/cover.png"
tags:
  - XLSForm
hidden: true
author: Alexandre Annic -- Software Engineer
---

In an XLSForm, the 'name' column is the technical identifier of a question.

In the missions I've worked on, I've seen forms where question names were just a string of random letters because the author didn't see much value in them, 
assuming the labels were enough.

And it caused us a lot of problems.

We must keep in mind that our form will become a database and may be used in many external tools.

Whether you're writing Excel formulas, building PowerBi dashboard, or developing Python scripts, relying on question and choice labels is not an option. 

I've written more about this, with concrete use cases, in that article, where I can go into more detail than in a LinkedIn post:
https://www.nexusportal.app/

Choose names that are meaningful, short, and stable. Your future self and everyone working with your data will thank you for it.

