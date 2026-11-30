---
title: "Teaching language models to correct mathematical reasoning"
summary: "I studied how to select math problems a student model can learn from and how to give it feedback at the step where a solution goes wrong."
slug: course-aware-distillation
lang: en
period: "Feb–Aug 2026"
role: "Second author · Advisor: Dr. Qingsong Wen, AI Research Institute, Squirrel Ai Learning"
tags: ["LLM distillation","Mathematical reasoning","Qwen3"]
order: 10
featured: false
draft: false
---

## Choosing practice problems

I investigated a Course Learnability Score that uses the student model’s performance on groups of problems to select challenging material it can still learn from.

## Finding the step that needs feedback

I compared reasoning traces to locate where they diverged. We marked the answer, the differing steps, and the supporting evidence as AnswerSpan, DiffSpan, and SupportSpan. A teacher model then supplied feedback on those spans, anchored to a verifier’s judgment.

## Evaluation

I evaluated the framework across three Qwen3 model sizes and six mathematical reasoning benchmarks. I am second author on the manuscript submitted to AAAI 2027.
