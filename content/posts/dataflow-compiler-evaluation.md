---
title: "A distributed dataflow compiler, and how I am evaluating it"
dek: "Notes from the experiment loop: what gets measured, and what turned out not to matter."
section: tech
date: 2026-09-20
topics: [Research, Distributed systems]
---

Cozaik takes one program and splits it across many machines. Most of the work is not the splitting; it is measuring the result honestly, and spotting when the pieces start fighting over the same resources.

## What gets measured

[Body paragraph: the QPF experiments, in plain words.]

## Contention

[Body paragraph: how contention shows up and how the demo detects it.]
