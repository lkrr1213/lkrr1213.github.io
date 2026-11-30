---
title: "基于脑电信号的疲劳检测"
summary: "我开发了 PyQt5 应用，将脑电数据预处理、模型训练、疲劳预测与性能可视化整合在同一个界面中。"
slug: eeg-analysis
lang: zh
period: "2024.05—2025.02"
role: "北京工业大学星火基金重点项目 · 导师：Lijuan Duan 教授"
tags: ["脑电信号","SEED-VIG","PyQt5"]
order: 7
featured: false
draft: false
---

## 背景

我们使用 SEED-VIG 数据集研究疲劳状态与脑电活动模式之间的关系。

## 我的贡献

我使用 Butterworth 带通滤波器处理 17 个通道的信号，提取五个频带的特征，并进行 Min-Max 归一化以供训练。

## 实现方法

我参与开发融合 LSTM、轻量 SqueezeNet 和通道／空间注意力的分类模型，并使用 PyQt5 将数据处理、训练、预测和评估结果可视化整合起来。

## 成果

在 SEED-VIG 测试数据上，团队的疲劳分类模型准确率为 85%，F1 分数为 0.83。项目形成一项脑机接口疲劳与疾病状态检测软件 V1.0 的软件著作权。
