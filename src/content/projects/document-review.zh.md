---
title: "软件工作量估算的离线审核工具"
summary: "我开发了可离线运行的浏览器工具，帮助审核人员把 COSMIC 和 NESMA 估算表中的问题追溯到具体单元格。"
slug: document-review
lang: zh
period: "2026.07—2026.09"
role: "软件开发实习生 · 中国移动通信集团设计院有限公司"
tags: ["React","SheetJS","Web Workers"]
order: 8
featured: false
draft: false
---

## 背景

审核人员需要对照多张关联表检查软件工作量估算。缺失的关键字段、重复记录或错误公式都可能影响估算结果。

## 我的贡献

我用 React 实现审核界面，通过 SheetJS 0.20.3 和 Web Workers 在后台解析 XLSX、XLS 和 CSV。应用以独立 HTML 文件运行，可在离线环境完成审核。

## 实现方法

我实现了数据类型、必填项、重复项、公式和跨表一致性校验，用业务键匹配不同表格中的记录，并将发现的问题定位到单元格。

## 成果

审核人员可以对每项问题记录反馈，并将检查结果导出为 CSV 或 JSON。
