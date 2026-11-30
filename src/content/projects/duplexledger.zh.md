---
title: "DuplexLedger 全双工语音智能体记忆评测"
summary: "用户纠正了刚说过的信息，或转头与旁人交谈时，语音智能体该记住什么？我参与构建双语评测基准，并设计用于跟踪这些变化的记忆模块。"
slug: duplexledger
lang: zh
period: "2026.02—2026.08"
role: "第三作者 · 导师：南洋理工大学 Kun Wang 博士"
tags: ["语音智能体","事务记忆","ACT-Mem"]
order: 11
featured: false
draft: false
---

## 评测设计

我参与构建了 1,094 段中英文对话，覆盖打断、简短应答、停顿和向旁人说话四种场景。我们逐事件标注写入、更新、忽略或保留记忆的操作，再用 6,564 个问题与检查项检验智能体在同一段会话中记住了什么。

## 记忆机制

我参与设计了 ACT-Mem，在冻结的 MiniCPM-o 4.5 上接入含 892 万个可训练参数的记忆模块。事件控制器决定哪些信息可以写入，带版本的记录保存新事实替代旧事实的过程，检索器按类型取回回答所需的证据。

## 实验结果

在 219 段留出会话上，ACT-Mem 回答事实最新取值的准确率从 4.11% 提高到 8.68%。实验也观察到被打断后，系统停止说话的速度变慢。我是 ICLR 2027 投稿版本的第三作者。

## 论文、代码与数据

[arXiv 预印本](https://arxiv.org/abs/2610.27581) · [团队代码仓库](https://github.com/lyx-researcher/DuplexLedger) · [双语数据集](https://huggingface.co/datasets/dontdef/DuplexLedger)
