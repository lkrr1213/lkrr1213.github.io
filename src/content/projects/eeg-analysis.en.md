---
title: "EEG-based fatigue detection"
summary: "I built a PyQt5 application that takes EEG data through preprocessing, model training, fatigue prediction, and performance visualization."
slug: eeg-analysis
lang: en
period: "May 2024–Feb 2025"
role: "Spark Fund key project · Advisor: Prof. Lijuan Duan, BJUT"
tags: ["EEG","SEED-VIG","PyQt5"]
order: 7
featured: false
draft: false
---

## Background

We used the SEED-VIG dataset to study how patterns in brain activity change with fatigue.

## My contribution

I processed recordings from 17 channels with a Butterworth band-pass filter, extracted features across five frequency bands, and applied min–max normalization for training.

## Method

I contributed to a hybrid classifier combining an LSTM, lightweight SqueezeNet, and channel and spatial attention. I integrated preprocessing, training, prediction, and visualization in a PyQt5 interface.

## Outcome

On the SEED-VIG test data, our fatigue classifier achieved 85% accuracy and an F1 score of 0.83. The project resulted in a software copyright for the Brain-Computer Interface Fatigue and Disease State Detection Software V1.0.
