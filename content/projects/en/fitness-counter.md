---
slug: fitness-counter-vision-computadora-ejercicios
locale: en
title: Fitness Counter
description: Automatic exercise repetition counting through real-time body pose analysis.
publishedAt: 2024/09/14
readingTime: 5
cover: fitness-counter/cover.webp
favorite: false
tags:
  - AI
  - Computer Vision
  - OpenCV
  - MediaPipe
  - Fitness Tech
  - Python
  - Health
---
# Fitness Counter: Automatic exercise counting with Computer Vision

> **Problem:** keeping count of repetitions while exercising.
>
> **Decision:** detect the pose with MediaPipe Pose and count from joint angles, using only a webcam.
>
> **Result:** an application that counts push-ups, squats, crunches and leg raises in real time, accepting a 5% error margin in exchange for stability. Built in 2021, before the generative AI boom.

## Introduction

Tracking physical exercise accurately is a common challenge for athletes and people in rehabilitation alike. In 2021 I built **Fitness Counter**, an application that uses computer vision to count exercise repetitions automatically by analyzing body pose in real time.

The project addressed a real problem: the difficulty of keeping a mental count while exercising, especially in high-intensity routines or when learning a new technique.

## 🎯 The Challenge

Create a system that:
- Automatically detected different types of exercises
- Counted repetitions with high accuracy
- Gave real-time feedback on form
- Worked with standard equipment (a webcam)

## ⚒️ Tech Stack

- **OpenCV**: real-time video processing
- **MediaPipe Pose**: detection of 33 body landmarks
- **Python** + **NumPy**: application logic and math
- **Scikit-learn**: exercise classification algorithms
- **Custom Rep Counter Module**: built specifically for the project

## 🏗️ System Architecture

### Processing pipeline
1. **Video capture**: frame acquisition from the camera
2. **Pose detection**: identification of body landmarks
3. **Angle calculation**: analysis of key joints
4. **Exercise classification**: recognition of the current movement
5. **Repetition counting**: detection of complete cycles
6. **Visual feedback**: real-time response

### Implemented exercises
- **Push-ups**
- **Squats**
- **Crunches**
- **Leg raises**

## 🔮 Future Applications
### Physical rehabilitation
* Monitoring therapy exercises
* Preventing poor posture
* Automatic progress logging

### Sports training
* Advanced technique analysis
* Muscle fatigue detection
* Routine optimization

### Corporate wellness
* Office exercise programs
* Preventing injuries from sedentary work
* Gamifying workplace fitness

## Conclusions

*   **UX matters from the start:** an accurate algorithm is useless if the interface gives no clear feedback. A simple "detected" vs. "not detected" indicator improved the experience enormously.
*   **Less is more:** my first design, with many complex gestures, failed. Reducing interaction to the essentials made the app immediately usable.
*   **Test with real users, early:** what I found intuitive was not always so for others. Early feedback guided me to the features that really mattered.
*   **"Perfect" is the enemy of "working":** accepting a 5% error margin to get a stable, responsive app was the best technical and UX decision I made.

This project taught me that success does not lie in the most complex technology, but in creating an experience people *can* and *want* to use.
