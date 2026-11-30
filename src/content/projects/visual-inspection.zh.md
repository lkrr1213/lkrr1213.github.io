---
title: "晶圆缺陷识别模型的解释可信度评估"
summary: "我比较了四种视觉模型，检验解释热图能否定位真正影响晶圆缺陷分类结果的区域。"
slug: visual-inspection
lang: zh
period: "2025.10—2026.01"
role: "第三作者 · CICAI 2026"
tags: ["可解释人工智能","晶圆检测","WM-811K"]
order: 2
featured: true
draft: false
---

## 背景

热图可以突出一处看似合理的缺陷，但该区域对分类决定的实际影响可能很小。我们评估不同解释方法对模型决策的忠实程度。

## 我的贡献

我在 WM-811K 晶圆图数据集上训练并评估 DenseNet121、ResNet18+CBAM、Swin-Tiny 和 ViT-Tiny，使用三个随机种子与类别均衡指标。

## 实现方法

我们将 Grad-CAM、Attention Rollout 与模型无关的 RISE 方法对照。我分析了删除与插入实验的 AUC 及解释稳定性，并制作跨架构对比图。

## 成果

论文获 CICAI 2026 接收，我是第三作者。[阅读 arXiv 预印本](https://arxiv.org/abs/2605.14255)
