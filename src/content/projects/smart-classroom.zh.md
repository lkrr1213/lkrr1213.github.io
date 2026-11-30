---
title: "智慧教室多传感器物联网监测终端"
summary: "我在 ARM9/Linux 上搭建触屏终端，统一显示有线和 ZigBee 无线传感器读数，并支持在设备上查询历史数据。"
slug: smart-classroom
lang: zh
period: "2026.04—2026.06"
role: "嵌入式系统课程项目 · 导师：北京工业大学 Wenjun Zhu 教授"
tags: ["嵌入式 Linux","ZigBee","Qt","SQLite"]
order: 4
featured: false
draft: false
---

## 背景

终端将本地温湿度和雨量传感器数据与 ZigBee 节点上传的测量值汇集到同一界面。

## 我的贡献

我通过 Linux 字符设备接入 SHT11 温湿度传感器和雨量传感器，使用 Qt/Embedded 实现实时读数、趋势图与历史查询。

## 实现方法

我通过 UART 实现 ZigBee 路由器与协调器通信，对帧长度和 XOR 校验值进行检查，遇到异常帧时逐字节恢复同步。有线和无线读数使用统一的数据模型。

## 成果

我将采集、界面绘制和 SQLite 操作拆分到不同进程与线程，实现事务式数据库迁移，并在硬件上验证了完整的数据流程。

在板级联调时，我定位并解决了 LCD 显示故障、触摸坐标偏移和无线链路丢包问题。
