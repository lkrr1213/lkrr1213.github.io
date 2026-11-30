---
title: "DuplexLedger and memory in full-duplex speech agents"
summary: "When a caller corrects a detail or speaks to someone else, what should a voice agent remember? I helped build a bilingual benchmark and a model that tracks these decisions."
slug: duplexledger
lang: en
period: "Feb–Aug 2026"
role: "Third author · Advisor: Dr. Kun Wang, Nanyang Technological University"
tags: ["Speech agents","Transactional memory","ACT-Mem"]
order: 11
featured: false
draft: false
---

## Benchmark design

I helped develop 1,094 bilingual sessions covering interruptions, brief listener responses, pauses, and speech addressed to someone else. We labeled when the agent should write, update, ignore, or retain information. A set of 6,564 questions and checks tests what the agent remembers within each session.

## Memory architecture

I worked on ACT-Mem, an 8.92-million-parameter memory module attached to a frozen MiniCPM-o 4.5 model. An event controller decides which facts to admit. A versioned ledger records when a new fact supersedes an old one, and a typed retriever returns the evidence for an answer.

## Results and public materials

On 219 held-out sessions, ACT-Mem raised accuracy on questions about the latest value of a fact from 4.11% to 8.68%. The paper also reports slower stopping after an interruption. I am third author on the ICLR 2027 submission.

## Paper, code, and data

[arXiv preprint](https://arxiv.org/abs/2610.27581) · [Team code repository](https://github.com/lyx-researcher/DuplexLedger) · [Bilingual dataset](https://huggingface.co/datasets/dontdef/DuplexLedger)
