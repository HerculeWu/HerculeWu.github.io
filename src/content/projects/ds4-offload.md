---
title: "ds4: running an 81 GB LLM on a 6 GB gaming GPU"
summary: My fork of the DwarfStar inference engine that runs the 81 GB DeepSeek-V4-Flash model on a consumer GPU by streaming experts through an SSD, RAM and VRAM cache. About 7× faster decode than the naive baseline.
date: 2026-06-24
tags: [LLM inference, CUDA, C, performance]
repo: https://github.com/HerculeWu/ds4
featured: true
---

A fork of [antirez/ds4](https://github.com/antirez/ds4) (DwarfStar), a small native inference engine for DeepSeek V4
Flash. Upstream targets big machines: 96 to 128 GB Macs or a DGX Spark. My fork brings the floor down to an ordinary
desktop: it runs the full 81 GB model on a GTX 1660 Ti with 6 GB of VRAM and 31 GB of system RAM.

## The idea

The usual rule for local LLMs is that the model has to fit in memory. DeepSeek-V4-Flash is a mixture-of-experts model,
though, and each token activates only 6 of 256 experts per layer. So instead of loading the whole model, the engine
streams the few weights each token needs through a three-tier cache, with the CPU as memory manager and the GPU as
accelerator:

```
SSD   (the full ~81 GB model, mmap-backed)   cold experts stream up on demand
 ▼
RAM   (warm-expert LRU cache)                 hot experts served over PCIe, no disk read
 ▼
VRAM  (slot-bank the GPU computes on)
```

## What I changed

About 4,900 lines across the CUDA and loader path, leaving the Metal backend and the public interface untouched. I
built it in measured phases:

1. **Measure first.** CPU diagnostics for the byte budget and expert locality showed a ~77 % LRU hit rate was
   achievable before any cache code was written.
2. **VRAM slot-bank.** A pure-C, unit-tested LRU core wired into the routed-MoE kernels.
3. **Backbone streaming ring.** VRAM-aware streaming for the dense layers, per-row embedding gathers and fail-loud
   guards so a cache miss can never silently corrupt the output.
4. **Backbone RAM cache.** Keeping the dense backbone in RAM instead of rereading ~8.8 GB per token: ~4.3× faster decode.
5. **Expert RAM tier.** A pinned-host LRU between disk and VRAM, hitting 65–80 % when warm: another ~1.9×.
6. **Scale-up.** Capability gates, shape-derived sizing, a big-memory profile and a multi-GPU pipeline split, so the
   same code runs faster on larger machines.

## Results

On the GTX 1660 Ti, whole-stream decode went from **0.06 to ~0.44 tokens/s** (about 7×), and the warm GPU decode rate
measured with `ds4-bench` is **1.10 tokens/s**. Output with the cache on and off is byte-identical: the cache only
changes where a weight comes from, never its value.
