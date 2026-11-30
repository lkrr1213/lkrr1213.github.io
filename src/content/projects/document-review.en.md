---
title: "Offline review of software effort estimates"
summary: "I built a standalone browser tool that helps reviewers trace inconsistencies in COSMIC and NESMA estimation spreadsheets to the cells that caused them."
slug: document-review
lang: en
period: "Jul–Sep 2026"
role: "Software development intern · China Mobile Group Design Institute Co., Ltd."
tags: ["React","SheetJS","Web Workers"]
order: 8
featured: false
draft: false
---

## Background

Reviewers check software effort estimates across several linked worksheets. A missing key, duplicate record, or inconsistent formula can affect the final estimate.

## My contribution

I built the React application and used SheetJS 0.20.3 and Web Workers to parse XLSX, XLS, and CSV files in the background. The standalone HTML application runs fully offline.

## Method

I implemented checks for data types, required fields, duplicates, formulas, and cross-sheet consistency. Business keys match records across sheets so reviewers can trace each finding to a cell.

## Outcome

Reviewers can record feedback against a finding and export the results as CSV or JSON.
