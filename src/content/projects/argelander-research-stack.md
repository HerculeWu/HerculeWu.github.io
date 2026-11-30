---
title: "Argelander Research Stack: a research workspace shared with AI agents"
summary: ArgelanderSpace, a local app for reading, planning and writing research with an AI Copilot, and sci-skills, a Claude Code plugin that turns papers into argument graphs and drafts the next paper.
date: 2026-11-23
tags: [AI agents, research tools, open source]
repo: https://github.com/HerculeWu/argelanderspace
link: https://herculewu.github.io/sci-skills/
linkLabel: How sci-skills works
featured: true
---

Research is scattered across too many tools: a PDF reader, a reference manager, a folder of notes, a to-do app,
Overleaf, and a chat window you keep pasting things into. This project brings that work into one place and gives
AI agents a seat in it. It has two parts that share one idea, the **argument graph**.

[ArgelanderSpace on GitHub](https://github.com/HerculeWu/argelanderspace) · [sci-skills on GitHub](https://github.com/HerculeWu/sci-skills) · [How sci-skills works](https://herculewu.github.io/sci-skills/)

![The ArgelanderSpace reader with the Copilot beside it, explaining how a paper's tidal-tail length was derived](/images/projects/argelanderspace-copilot.webp)

## ArgelanderSpace: the workspace

A local research workspace you share with your AI agent. The built-in Copilot knows what you are reading, what your
plan says and what your draft looks like, so you can ask about "this figure" or "my introduction" without explaining
anything first.

- **Reader** that keeps the figures, equations and references a passage mentions beside the text.
- **Library** that draws the citations between your papers, with NASA ADS suggestions on the same map.
- **Plans and Writer** next to your reading: tasks link to papers, and the manuscript cites straight from the library.
- **Agent access** from the terminal, so Claude Code and other agents can work in the same project.
- Local-first: your data stays in your project folder, with no telemetry.

## sci-skills: the agent skills

A Claude Code plugin with skills for the whole research loop: find papers on NASA ADS, read one paper into a graph of
its arguments, join a set of papers along their citations into an argument library, draw a research proposal from it,
carry the proposal out round by round, and build and write the paper that reports it.

## The shared idea: argument graphs

A paper's argument is a chain: observations lead to a measurement, a measurement and a model lead to an inference,
and several inferences add up to the conclusion. Both tools lay that chain out as a graph of Toulmin arguments
(claim, grounds, warrant, qualifiers and rebuttals), so you can trace a conclusion back to the evidence it really
depends on, see which steps rest on outside work, and recall a paper months later in minutes.

![An argument graph with one argument selected: its claim, grounds, warrant and sources in the paper](/images/projects/argelanderspace-argument.webp)
