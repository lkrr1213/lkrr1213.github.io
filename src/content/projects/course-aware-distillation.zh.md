---
title: "面向数学推理的语言模型蒸馏"
summary: "我研究如何挑出对学生模型有学习价值的数学题，以及如何在长推理过程中找到出错的步骤并给予反馈。"
slug: course-aware-distillation
lang: zh
period: "2026.02—2026.08"
role: "第二作者 · 导师：松鼠 Ai 人工智能研究院 Qingsong Wen 博士"
tags: ["大模型蒸馏","数学推理","Qwen3"]
order: 10
featured: false
draft: false
---

## 选择训练题目

我研究了课程可学习性评分（Course Learnability Score），依据学生模型在不同题组上的表现，选出有挑战且仍有学习空间的题目。

## 定位需要反馈的步骤

我对照不同推理轨迹，定位解题过程出现关键分歧的位置。我们将答案、差异步骤和支持证据分别标为 AnswerSpan、DiffSpan 和 SupportSpan，再结合验证器的判断，由教师模型对相应片段给出反馈。

## 实验评估

我在三种参数规模的 Qwen3 模型和六个数学推理基准上评估了这一方法。我是该稿件的第二作者，稿件已投稿至 AAAI 2027。
