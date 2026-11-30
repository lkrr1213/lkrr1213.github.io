---
title: "Auditing explanations for wafer defect classifiers"
summary: "I compared four vision models to test whether their heatmaps identify the wafer regions that actually drive a defect prediction."
slug: visual-inspection
lang: en
period: "Oct 2025–Jan 2026"
role: "Third author · CICAI 2026"
tags: ["Explainable AI","Wafer inspection","WM-811K"]
order: 2
featured: true
draft: false
---

## Background

A heatmap can highlight a plausible defect region even when that region has little effect on the classifier’s decision. We tested how faithfully different explanation methods track model behavior.

## My contribution

I trained and evaluated DenseNet121, ResNet18 with CBAM, Swin-Tiny, and ViT-Tiny on WM-811K wafer maps using three random seeds and class-balanced metrics.

## Method

We compared Grad-CAM and Attention Rollout with the model-agnostic RISE method. I analyzed deletion and insertion AUC and stability across models and produced comparative visualizations.

## Outcome

The paper was accepted at CICAI 2026. I am the third author. [Read the arXiv preprint](https://arxiv.org/abs/2605.14255)
