---
title: "A multi-sensor monitoring terminal for classrooms"
summary: "I built an ARM9/Linux touchscreen terminal that combines wired and ZigBee sensor readings and keeps a queryable history on the device."
slug: smart-classroom
lang: en
period: "Apr–Jun 2026"
role: "Embedded systems course project · Advisor: Prof. Wenjun Zhu, BJUT"
tags: ["Embedded Linux","ZigBee","Qt","SQLite"]
order: 4
featured: false
draft: false
---

## Background

The terminal brings local temperature, humidity, and rain-sensor readings together with measurements from a wireless ZigBee node.

## My contribution

I connected SHT11 and rain sensors through Linux character devices and built a Qt/Embedded touchscreen interface for current values, trends, and historical queries.

## Method

I implemented the ZigBee router–coordinator link over UART, validating frame length and XOR checksums and resynchronizing byte by byte after a malformed frame. Local and wireless readings share a common data model.

## Outcome

I separated acquisition, rendering, and SQLite operations across processes and threads, implemented transactional database migration, and tested the complete path on hardware.

During board integration, I diagnosed and fixed an LCD display failure, a touchscreen coordinate offset, and packet loss on the wireless link.
