---
slug: ar-viewer
locale: en
title: AR Viewer
description: How I built an application that displayed images and videos when it detected ArUco codes, for my machine learning course.
publishedAt: 2022/05/01
readingTime: 2
cover: ar-viewer-cover.png
favorite: false
tags:
  - Augmented Reality
  - Python
  - University Project
  - Visual Computing
---

# AR Viewer: My first Augmented Reality project with ArUco codes

> **Problem:** blend digital content into the real world without expensive equipment.
>
> **Decision:** use ArUco markers and Python, with a camera as the only sensor.
>
> **Result:** images and videos anchored to each code and following it as the camera moved. A university project that predates the generative AI boom.

For my machine learning course, I wanted to build something that mixed the real and digital worlds. The idea was an augmented reality application: point the camera at special codes (called ArUco) and images and videos appear superimposed on the screen.

## The Simple Idea

The application worked like this:
1. The camera captured the scene in real time
2. When it detected an ArUco code in the real world
3. It automatically showed a related image or video
4. The digital content appeared "stuck" to the code on screen

## What I Built

With this project I could:
- Show images of planets when certain codes were detected
- Play explanatory videos on others
- Keep the content following the code even when the camera moved
- Create an immersive experience with accessible technology

## What I Learned

- Augmented reality does not require expensive equipment
- Python has very approachable libraries to get started
- The magic is in seeing digital content integrated into your surroundings
- Hands-on projects are the best way to learn

## Conclusion

Building this application was like doing magic with code. Seeing an image appear exactly where I had placed the ArUco code, and stay there as I moved, was one of the most rewarding experiences of my university years. It showed me that with curiosity and dedication, any student can create innovative technology experiences.
