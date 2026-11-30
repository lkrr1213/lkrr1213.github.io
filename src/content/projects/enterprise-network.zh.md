---
title: "企业网络组建、协议分析与 Java 即时通信"
summary: "我搭建并测试了多网段网络，用 Wireshark 分析实际报文，并参与扩展基于 Java Socket 的聊天和文件传输功能。"
slug: enterprise-network
lang: zh
period: "2026.07—2026.08"
role: "网络配置、协议分析与应用开发"
tags: ["OSPF","Wireshark","Java Socket"]
order: 13
featured: false
draft: false
---

## 网络搭建

我规划 IP 地址，配置 VLAN Trunk、静态路由、OSPF、访问控制列表、NAT/PAT 和 PPP，使多个网段能够互通。

## 协议分析与测试

我用 Wireshark 检查 ICMP 报文、DNS 查询与响应、TCP 三次握手及 UDP 数据报，排查 DCE 时钟、PPP 封装及路由可达性问题。连通性测试验证了跨网段双向通信和动态路由收敛，此次测试流量的丢包率为 0%。

## 应用开发

我参与扩展 Java Socket 即时通信系统，涵盖注册登录、单聊与群聊、好友管理、在线状态与文件传输。
