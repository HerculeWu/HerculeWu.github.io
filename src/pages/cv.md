---
layout: ../layouts/Page.astro
title: Curriculum Vitae
description: Education, research, publications, projects and skills of Wenjie Wu
showPdf: true
---

PhD researcher in astrophysics at the University of Bonn. I model the dynamics of star clusters with large direct
N-body simulations on supercomputers, and over the past year I have also been building AI agents and research tools:
a desktop research workspace with a built-in AI assistant, multi-agent pipelines for running simulations, and
hackathon projects with my team, Argelander.

## Work experience

**Technical consultant (part-time)** · Polaris-Walker · Oct 2026 – present

- Advise the project lead on technical design and solve development problems.
- Support the backend and system integration of an internal business system for a trading company, and help prepare client demos of an AI assistant product.

## Research experience

**PhD Researcher** · University of Bonn, Argelander-Institut für Astronomie · Apr 2024 – present\
Bonn, Germany

- Design, run and tune large direct N-body simulations of star clusters on HPC clusters (Slurm, MPI, GPU), and manage the compute resources and simulation data.
- Develop quantitative models and statistical methods for analysing simulation and observational data.
- Built a multi-agent pipeline that plans simulation parameters, deploys runs, checks their quality and archives the results, with human approval for key steps.
- Built a set of literature agent tools that search NASA ADS, break papers down into their argument structure and join them into a knowledge graph.

## Education

**PhD in Astrophysics** · University of Bonn · Apr 2024 – Apr 2027 (expected)\
Topic: *The influence of the internal stochasticity of the initial mass function on the dynamical evolution of star clusters*

**M.Sc. in Astrophysics** · University of Bonn · Oct 2021 – Mar 2023\
Grade 1.6 · Thesis: *Mass segregation and velocity dispersion as evidence for a dark star cluster*

**B.Sc. in Physics** · University of Bonn · Oct 2017 – May 2021\
Grade 2.0 · Thesis: *Halo shapes from galaxy-galaxy-galaxy lensing*

## Publications

**First author**

1. **W. Wu**, P. Kroupa, V. V. Jadhav (2026). *Statistical study for binary star evolution in dense embedded clusters.* [arXiv:2601.22767](https://arxiv.org/abs/2601.22767)
2. **W. Wu**, P. Kroupa, J. Pflamm-Altenburg (2024). *Mass segregation and velocity dispersion as evidence for a dark star cluster.* [arXiv:2405.00775](https://arxiv.org/abs/2405.00775)

**Co-author**

3. V. V. Jadhav, D. Risbud, P. Kroupa, **W. Wu** (2025). *Tidal tails of nearby open clusters. II. A review of simulated properties and the reliability of observational catalogues.* A&A 704, A50. [arXiv:2508.15056](https://arxiv.org/abs/2508.15056)
4. J.-W. Zhou, P. Kroupa, **W. Wu** (2024). *The evolution of the mass–radius relation of expanding very young star clusters.* [arXiv:2409.20271](https://arxiv.org/abs/2409.20271)
5. P. Kroupa, J. Pflamm-Altenburg, S. Mazurenko, **W. Wu**, I. Thies, V. Jadhav, T. Jerabkova (2024). *Open star clusters and their asymmetrical tidal tails.* ApJ. [arXiv:2405.09609](https://arxiv.org/abs/2405.09609)
6. V. V. Jadhav, P. Kroupa, **W. Wu**, J. Pflamm-Altenburg, I. Thies (2024). *The spin, expansion and contraction of open star clusters.* A&A 687, A89. [arXiv:2404.05327](https://arxiv.org/abs/2404.05327)

## Talks

- *High-Performance Direct N-body Simulations of Embedded Star Clusters.* Marvin's Second Anniversary: The Community Event at the End of the Universe, University of Bonn, March 2026.
- *Conditions for and features of dark star clusters.* JH-meeting on stellar populations, gravitational dynamics and MOND-based cosmology, Jindřichův Hradec, Czech Republic, November 2022.

## Selected projects

More details on the [projects page](/projects/).

- **[ArgelanderSpace and sci-skills](/projects/argelander-research-stack/)** (since Jun 2026, open source). A local desktop research workspace with reading, a citation graph, plans, LaTeX writing and a built-in AI assistant, plus a Claude Code plugin that turns papers into argument graphs. TypeScript, React, Rust.
- **[ds4: an 81 GB LLM on a 6 GB GPU](/projects/ds4-offload/)** (May–Jun 2026). Fork of the DwarfStar inference engine; I added an SSD → RAM → VRAM expert cache in CUDA/C that runs DeepSeek-V4-Flash on a consumer GPU, about 7× faster than the naive baseline.
- **[GOSIM 2026 Agentic Observer Hackathon](/projects/agentic-observer-hackathon/)** (Oct 2026). Team lead of Team Argelander; an autonomous agent that schedules a simulated spectroscopic sky survey. 5th place on the final leaderboard.
- **[SwitchTensor, NASA Space Apps 2026](/projects/switchtensor-planet-x/)** (Nov 2026). Two-person team; I built the backend and architecture of a web app for finding moving and changing objects in NASA SPHEREx data, from scratch to launch in 48 hours.

## Skills

- **Programming:** Python, C/C++, CUDA, TypeScript, SQL
- **HPC and infrastructure:** Slurm, MPI, Linux, Git, GitHub Actions CI/CD, PostgreSQL, SQLite
- **Web and apps:** React, Node.js, FastAPI, Cloudflare Workers
- **AI agents:** tool use, human-in-the-loop approval, skills and plugins, multi-agent orchestration, multiple model providers
- **Science:** star cluster and galactic dynamics, stellar astrophysics, numerical modelling, statistics and Bayesian analysis, data visualisation

## Languages

Chinese (native) · English (fluent, working language) · German (advanced)
