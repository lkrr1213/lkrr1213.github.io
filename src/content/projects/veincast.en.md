---
title: "VeinCast and interactions between atmospheric fields"
summary: "I ran global forecasting experiments on ERA5 data to study how connections between atmospheric variables change as the weather evolves."
slug: veincast
lang: en
period: "Feb–Aug 2026"
role: "Research contributor · Advisor: Dr. Kun Wang, Nanyang Technological University"
tags: ["Weather forecasting","ERA5","Graph attention"]
order: 12
featured: false
draft: false
---

## Model design

I worked on a dynamic graph that starts with known relationships between atmospheric fields and learns additional connections and their weights from the current atmospheric state.

## Experiments

I integrated graph-conditioned spatial attention and latent fusion to model interactions across variables and atmospheric levels. I compared forecasts on ERA5 using root mean square error (RMSE) and anomaly correlation coefficient (ACC).

## Forecast performance

In our submission experiments, VeinCast achieved the lowest RMSE in 24 of 30 comparisons and the highest ACC in 26 of 30. For temperature at 850 hPa, RMSE fell by 16.1% at a five-day lead and 13.7% at a fourteen-day lead relative to the best comparison baseline at each lead time. I am fifth author on the manuscript submitted to CVPR 2027.
