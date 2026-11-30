---
title: "Indoor map prediction for autonomous robots"
summary: "I helped develop SenseMapNet to predict what lies beyond a robot’s current view and guide exploration in unfamiliar buildings."
slug: robot-exploration
lang: en
period: "Feb 2024–Jan 2025"
role: "Research contributor · Advisor: Assoc. Prof. Fei Qiao, Tsinghua University"
tags: ["Robotics","SenseMapNet","Path planning"]
order: 1
featured: true
draft: false
---

## Background

A robot choosing its next frontier has only a partial map. We studied whether predicting the structure behind occlusions could help it choose a shorter exploration route.

## My contribution

I worked on combining multiscale features through deconvolution and skip connections and analyzed experiments on the KTH and HouseExpo datasets.

## Method

SenseMapNet combines a convolutional encoder–decoder with a Transformer stream for image patches. The navigation pipeline incorporates predicted obstacle probabilities into a global map, clusters frontiers, and plans paths with A*.

## Outcome

The study reported a structural similarity score (SSIM) of 0.78. Compared with conventional frontier exploration, the robot reduced exploration time by 46.5% while maintaining 88% coverage. I was third author on the IJCNN 2025 paper. [Read the paper](https://doi.org/10.1109/IJCNN64981.2025.11227558)
