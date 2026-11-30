---
title: "SwitchTensor: hunting for Planet X with SPHEREx"
summary: A browser app for blink-comparing NASA SPHEREx images to find things that move or change in the infrared sky. NASA Space Apps 2026, Planet X and SPHEREx challenge.
date: 2026-11-15
tags: [hackathon, NASA Space Apps, SPHEREx, web app]
repo: https://github.com/hou-physics/SwitchTensor
link: https://planetx.switchtensor.com/
linkLabel: Open the app
featured: true
---

**Team Argelander** (Wenjie Wu: backend and architecture; Zhengxu Hou) · NASA Space Apps Challenge 2026 · Challenge: *Planet X and SPHEREx* · Local event: Aachen

[Watch the demo video](https://www.youtube.com/watch?v=BhHL5C2Zv-A)

![Band View E on the WISE 0855 practice target, with the epoch bar, colour–magnitude diagram and verdict](/images/projects/switchtensor-wise0855.png)

## What it does

SwitchTensor lets anyone look for things that move or change in the infrared sky, using real images from NASA's
SPHEREx mission. Type coordinates or a star's name, or pick a practice target, and SwitchTensor gathers every SPHEREx
image of that patch of sky and plays the visits in time order: a **blink**, the same method that found Pluto in 1930.
What jumps is moving; what flickers is changing brightness.

- **Tell what it is.** SPHEREx observes every position in 102 colours from 0.75 to 5 µm. A click shows an object's
  spectrum, and colour views show whether it is redder than the stars around it, as a cold brown dwarf would be.
- **Rule out what is known.** Gaia DR3 marks catalogued and fast-moving stars; IMCCE SkyBoT marks known asteroids.
- **Longer baseline.** WISE / NEOWISE images from 2010 on can be added in front of SPHEREx to reveal slow movers over years.
- **Learn on known answers.** Six practice targets (Barnard's Star, Epsilon Indi B, WISE 0855−0714, R Draconis,
  RW Aurigae and an artefact field) come with hints and answers.

## How it works

The app runs in the browser (TypeScript, WebGL2) and reads SPHEREx Level 2 images straight from NASA's open-data copy
on AWS with HTTP range requests, so only the pixels of the chosen field are downloaded. The whole state lives in the
URL, so a link shows someone else exactly what you see.
