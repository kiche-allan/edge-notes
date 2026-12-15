---
title: "A distributed dataflow compiler, and how I am evaluating it"
dek: "Notes from the experiment loop: what gets measured, and what turned out not to matter."
section: tech
series: building-cozaik
part: 1
date: 2026-09-20
topics: [Research, Distributed systems]
cover: tech-rack
---

Cozaik takes one program and splits it across many machines. Most of the work is not the splitting; it is measuring the result honestly, and spotting when the pieces start fighting over the same resources.

## What gets measured

Each experiment runs the same program on one machine, then split across two, four and eight. I measure total run time, how much data moves between machines and how evenly the work is spread. The surprise so far: the split itself is cheap. Moving data between the pieces is where the time goes.

## Contention

Contention looks like one machine waiting on another that is busy serving someone else. In the numbers it shows up as long, uneven waits on the same link or disk. The demo watches those waits live and flags a stage when its wait time jumps well above the rest, so you can see which pieces are fighting before the whole job slows down.
