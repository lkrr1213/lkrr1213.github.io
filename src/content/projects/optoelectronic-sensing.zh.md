---
title: "光电传感与生物医学信号处理"
summary: "我模拟光在多层组织中的传播，并实现数字滤波算法，从光电容积脉搏波（PPG）中提取脉动成分。"
slug: optoelectronic-sensing
lang: zh
period: "2024.10—2026.06"
role: "北京工业大学基石与顶石项目 · 导师：Yiyang Xie 教授"
tags: ["FPGA","COMSOL","PPG"]
order: 5
featured: false
draft: false
---

## 背景

课题组研究用于无创血糖监测的谐振腔光电传感。我参与了控制硬件、组织光学仿真与信号分析。

## 我的贡献

我参与 FPGA 和 PCB 控制系统开发，并复现了基于 Transformer 的血糖预测模型 Gluformer。

## 实现方法

我在 COMSOL 中建立二维多层组织模型，在六种散射配置下，比较 VCSEL 和 LED 在 660 nm、940 nm 两种波长下的光场分布。

## 成果

我实现移动平均与 IIR 基线跟踪的级联滤波，从 PPG 信号中分离脉动与基线成分，并比较滤波前后的波形、频谱和时频特征。
