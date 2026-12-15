---
title: "Cozaik, explained: where should each piece of a program run?"
dek: "The plain-English version of our Carnegie Mellon paper on placing programs across many devices, and moving them when a device drops off."
section: tech
series: building-cozaik
part: 2
date: 2026-12-15
topics: [Research, Distributed systems]
cover: tech-rack
---

Our paper is done. *Cozaik: A Compiler for Optimized Distributed Placement*, by me and Joannah Nanjekye at Carnegie Mellon University, is now in its camera-ready form. [Download the PDF](/papers/cozaik-kiche-nanjekye-2026.pdf).

This post is the version I'd give over tea: what problem it solves, how, and what the numbers say.

## The problem

More and more programs don't run on one computer. A traffic system might use cameras at junctions, small computers in roadside boxes, and a server in a data centre. Each part of the program has to run *somewhere*, and where you put it changes everything: how fast it finishes, how much power it burns, and what happens when one box goes offline.

Three things make this hard:

- **Many apps share the same devices.** A camera feeding a traffic app might also feed a flood-monitoring app. They compete for the same processors and network.
- **Devices fail.** At city scale, something is always down, slow, or out of battery. You have to plan for it, not hope it won't happen.
- **The choices explode.** With 10 tasks and 5 devices there are almost 10 million possible placements. You can't try them all.

Cozaik builds on TTPython, a language from CMU for time-sensitive programs spread across devices. TTPython could check that a task landed on a device that *can* run it (does it have a camera?). It couldn't ask whether it was a *good* place, handle more than one app at a time, or recover when a device died. Cozaik adds those three things.

## The idea: make placement the compiler's job

You write your apps as ordinary Python with a few labels: this is an app, this part needs a camera, this part is critical, this one has a deadline and here is the backup plan if it misses it. The compiler then:

1. **Merges all the apps into one graph**, so it can see when two apps will fight over the same device. It does this in a way that keeps each app's internal order intact and doesn't invent false "app A must finish before app B" rules.
2. **Attaches costs to every piece**: roughly how long it takes on each device, how much energy it uses, and how long data takes to travel between devices.
3. **Searches for a good placement** with a method we call QPF.
4. **Keeps a ranked list of backup devices** for every task, so the runtime can react to failures instantly instead of starting the search again.

## Why "fastest device for everything" is wrong

The obvious approach is greedy: put every task on its fastest device. Think of matatus at rush hour. If every driver takes the single fastest road, that road jams and everyone is late. Spreading traffic across a slightly slower route gets more people home sooner.

Programs behave the same way. In one example from the paper, greedy placement puts everything on the big server. The two training branches then queue behind each other and the run takes **233.6 ms**. Moving just one branch to a slightly slower machine one cable away lets the two run side by side: **183.6 ms**, a 21% improvement. Greedy can never find that, because it means accepting a worse choice for one task to get a better result overall.

QPF finds these by trying many random complete placements, scoring each one exactly, and keeping the best. It sounds crude, but the maths is kind: the chance of finding a top-1% placement depends only on how many tries you make, not on how big the space is. A few hundred tries is enough; we use 1,000 to be safe.

## When devices fail

Each device is always in one of five states: active, suspected, failed, rejoining, or available. A missed heartbeat makes a device *suspected*, not failed. It gets a grace period so a brief network blip doesn't trigger a pointless reshuffle. Devices that keep flickering get more patience over time.

When a device really fails, its tasks are moved in order of importance. Essential tasks (data sources, the fusion step) always get a new home. Important ones come next. Normal ones, like a dashboard, can be paused if there isn't room, and come back automatically when capacity returns. The compiler works out which tasks are essential by looking at the shape of the program: what feeds many others, what joins many streams, what is the only bridge between two parts.

## When two tasks want the same device at the same time

Sharing a device isn't a problem on its own. Two tasks only clash if they need it *at the same moment*. Cozaik works out each task's time window and finds real overlaps. If the device has enough cores, each clashing task gets its own core and runs in parallel. If not, they take turns, and the operating system shares the time fairly.

On a city-scale test (55 tasks, 9 machines), 18 tasks actually clashed. One machine had enough cores to run its pair in parallel. The rest took turns.

## The numbers

- **Speed:** 6–27% faster than constraint-only placement on small clusters, and 34–71% faster on a 9-node cloud cluster. The more a program can run in parallel, the bigger the gain.
- **Energy:** optimising for energy instead of speed saves up to 20% on small clusters and 21–49% on the larger one, at the cost of a slower finish.
- **Failures:** zero placement-rule violations after failures. A new placement is computed in under 1.4 ms and lands within about 3% of a full re-optimisation.

## What it doesn't do yet

The honest bits, which are also in the paper:

- Our cost model predicts *relative* speed well, but in live runs it misses the cost of passing data between processes. So some predicted wins didn't fully show up end to end. Fixing the model is the next job.
- In a live failure test, the system didn't notice the failure on its own, because its health check only ran when messages arrived. It needs an independent timer.
- Optimising for energy only pays off when there is a real choice between low-power and high-power devices.

## Why I care

Kenya runs on systems like this: mobile money, traffic, power. They are spread across thousands of devices, and something is always failing somewhere. Making placement and recovery the compiler's job, instead of something every engineer re-invents by hand, is how we get systems that are faster and easier to trust.

The code is open source on GitHub under the cozaik repository. [Read the full paper](/papers/cozaik-kiche-nanjekye-2026.pdf).
