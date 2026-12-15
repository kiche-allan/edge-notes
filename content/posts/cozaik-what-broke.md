---
title: "What broke while building Cozaik, and how I fixed it"
dek: "Four problems I hit finishing the paper: missing source files, false contention, a model that disagreed with the live cluster, and failure detection that never fired."
section: tech
series: building-cozaik
part: 3
date: 2026-12-15
topics: [Research, Distributed systems]
cover: tech-cables
---

Research looks tidy in the final PDF; the real work is the stack of things that failed on the way there. This post covers four problems I hit while finishing Cozaik, a compiler that places distributed dataflow programs across edge and cloud devices, and what I did about each. I write it from Nairobi, where a cheap cloud cluster and a stubborn laptop are often the whole lab.

## 1. A paper with no source files

**The problem.** To publish the paper I needed a clean rebuild, but all I had was the compiled 56-page PDF. No LaTeX, no bibliography file, no figure sources. The ACM class file (acmart) was not installed, and the download mirror refused the connection.

**The fix.** I pulled acmart from GitHub, where access worked, and generated the class and bibliography style locally. I then retyped the paper section by section from the PDF text and reused its embedded figures. Missing fonts stopped the first compile, so I switched off font expansion, and both versions built.

**What I found on the way.** The original carried typos and duplicates: a misspelt title in one section, "Figure ??" references, a repeated figure and paragraph, and 17 duplicate bibliography entries. I corrected them and re-checked the arithmetic in the worked examples (for example, 183.6 ms against 233.6 ms is a 21% gain).

## 2. Contention that was not contention

**The problem.** Once several tasks land on one device, it is tempting to call that contention. On my nine-node test it is not: one device held seven tasks and none of them ever overlapped in time, because they formed a dependency chain.

**The fix.** I detect contention from time, not from location. Each task gets an execution window, the windows go into an interval tree per device, and only overlapping windows count. On the `eval_city` workload this flagged 18 of 55 tasks across six devices. Only one device had enough cores to run its two contending tasks side by side; the other five time-share.

**A correction from my supervisor.** My first write-up sorted contending tasks by ready time. Joannah pointed out that this is meaningless: contending tasks become ready at the same moment by definition, and the operating system scheduler, not the mapper, decides who runs first. I removed the sorting and the paper now says so explicitly.

## 3. The model and the live cluster disagreed

**The problem.** On the nine-node cluster the analytical model said my placement algorithm beat the static baseline by 34% to 71%. When I deployed the placements and timed real data items end to end, the picture was mixed: the algorithm won on three workloads (for example 942 ms against 1,368 ms on City), lost on two, and tied on one.

**The diagnosis.** The model counts compute and network transfer but not the cost of each hop between processes or the overhead of each task. So it flatters long chains placed on one machine and under-estimates placements spread across many.

**What I did.** I did not hide it. The paper reports the analytical gains as analytical, shows the measured comparison next to them, and names the missing terms as the next change to the cost model. Presenting a model result as a latency win would have been the easy mistake.

## 4. Failure detection that never fired

**The problem.** I killed a device in the middle of a live run, twice, expecting the runtime manager to notice and remap its tasks. It did not either time. Heartbeats were arriving correctly, yet nothing was declared failed.

**The diagnosis.** The staleness check only ran when a message handler fired. Once the data burst ended, no messages came, so the check never ran again.

**Where it stands.** The remapping logic itself works: computing an adapted placement takes 0.44 to 1.33 ms, with zero constraint violations. The gap is detection. The fix is a timer-driven health check that runs independently of traffic. I have identified it and written it up as a known limitation; I have not implemented it yet.

## What I took from it

- Check the claim against a live system before you publish it; a model is not a measurement.
- Define a term by what causes it, not by what looks like it. Co-location is not contention.
- Let your supervisor's correction change the text, not just the reply.
- Report the negative result. A failure that is named and explained is more useful to the next reader than a clean story.

[Read the full paper](/papers/cozaik-kiche-nanjekye-2026.pdf) · [Cozaik, explained](/tech/cozaik-explained)
