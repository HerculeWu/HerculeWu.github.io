---
title: "Agentic Observer Hackathon: 5th of 102 teams"
summary: An AI agent that runs a season-long spectroscopic sky survey on a virtual telescope. Team Argelander, GOSIM 2026, placed 5th on the hidden final cards.
date: 2026-10-08
tags: [hackathon, AI agents, sky survey, team lead]
repo: https://github.com/hou-physics/gosim2026-agentic-observer-argelander
link: https://create.gosim.org/survey26/platform/leaderboard/final-hidden
linkLabel: Leaderboard
featured: true
---

**Team Argelander** · GOSIM 2026 Agentic Observer Hackathon · **5th place** out of 102 teams (31,808 points)\
Team: Wenjie Wu (team lead), [Hou](https://github.com/hou-physics), [Wang](https://github.com/wanjeans33)

## The challenge

A virtual telescope at Paranal carries out a multi-fibre spectroscopic survey over one season of 121 to 365 nights.
At every step the agent decides whether to observe (where to point, which of up to 100 targets to put on fibres,
how long to expose, and under which program), to wait, or to report an instrument fault. The score rewards the best
exposure of each target and completed observation requests, and penalises missed required targets, false fault
reports and uneven coverage. Each run has a strict CPU budget, and some observation requests arrive as free-text
operator notes in Chinese, Japanese and encoded English that the agent has to understand.

The final ranking used four hidden sky "cards", each run three times; a single crash or timeout scored zero for that run.

## What we built

Our final agent combines a survey planner with LLM-driven stages for reading the operator notes and handling
observation requests. My part:

- led the team;
- built the **agent-to-agent (A2A) workflow** that connected the AI agents working on both sides of the team;
- provided the computing resources;
- ran a second agent fleet for stress tests, audits and code reviews of each release candidate.

## Result

| Card | E | F | G | H | Total |
|---|---|---|---|---|---|
| Argelander | 36,388 | 29,716 | 27,695 | 33,432 | **31,808** |

Full ranking on the [competition leaderboard](https://create.gosim.org/survey26/platform/leaderboard/final-hidden).
The code, documentation and the story of each development stage are in the
[team repository](https://github.com/hou-physics/gosim2026-agentic-observer-argelander).
