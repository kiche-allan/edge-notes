---
title: "Python 2 to 3: the migration that took a decade, and what is still broken"
dek: "The plain-English version of my study of 5,597 open-source projects: who moved, how they did it, and the quiet bugs left behind."
section: tech
series: python-migration-study
part: 1
date: 2026-12-15
topics: [Research, Python]
cover: tech-code
---

My second paper is finished: *More Than a Decade in Transition: A Large-Scale Empirical Study of Python 2 to Python 3 Migration*. [Download the PDF](/papers/python-2-to-3-migration-kiche-2026.pdf).

Here is what it found, without the tables.

## Why this migration was so hard

Python 3 came out in 2008 to fix old design problems: text and raw bytes were muddled together, `7/2` gave 3 instead of 3.5, and the standard library was untidy. The fixes were right, but they broke old code. Python 2's end of life was first set for 2015, then pushed to 1 January 2020.

Some breakages are easy. `print "hello"` is a syntax error in Python 3, so tools like `2to3` find and fix it every time. The dangerous ones look identical in both versions but behave differently:

- `d.keys()` and `map(f, xs)` used to return lists. Now they return lazy objects you can't index.
- `data[0]` on bytes used to give a one-character string. Now it gives a number.
- `7/2` used to be 3. Now it is 3.5.

No error is raised. The code passes review and fails months later on one particular input. Think of a SACCO system that ran fine for years and then mangles a member's name the first time it contains an unusual character.

## What I studied

I collected 5,597 Python projects on GitHub (at least 100 stars, actively maintained, no forks or tutorials), cloned each with its full history, and asked six questions: who migrated, how long it took, what broke, which tools people used, what bugs remain, and whether Python 3 keeps breaking things itself.

## What I found

**Most projects made it.** Of the 2,503 projects with a Python 2 history, 86.5% have moved to Python 3. About 8% are still on Python 2, most of them probably abandoned.

**It took years, not a weekend.** 86% supported both versions at once for a while, on average for about 4.8 years. Only 2.5% switched in one go. The final switch peaked in 2020, the deadline year, with 429 projects dropping Python 2. Deadlines work.

**The issue tracker remembers.** I found 263,114 migration-related issues and pull requests. 47,384 are still open. Where maintainers labelled them, bugs outnumbered feature requests almost four to one.

**People prepared the syntax early.** Half the projects used `__future__` imports to write Python 3-style code while still on Python 2. Only 14% used the `six` compatibility library, and very few used both. Projects picked one approach and stuck with it.

## The interesting part: bugs in "finished" projects

To find the quiet bugs, I built one scanner and ran it the same way on 31 projects that had already finished migrating. It works in three steps:

1. Find where raw bytes enter the program: files opened in binary mode, network reads, `struct.unpack`.
2. Look for 40 patterns of code that was correct in Python 2 but is wrong in Python 3 without raising an error.
3. Trace backwards through the file to check whether the suspicious value really came from raw bytes.

It examined 8,806 files and flagged 63,557 pattern matches. After checking by hand, **16 real defects in 10 projects** were left, including sqlmap, numpy, pandas, pip, pillow and Django REST Framework. The other 21 projects came out clean.

The worst pattern is a "safe" fallback: try to decode text as UTF-8, and if that fails, decode it as latin-1. Latin-1 never fails, so the error disappears. In numpy it silently corrupts text. In pandas it returns wrong values. In Django REST Framework it sits on the login path for Basic Authentication, which makes it a security weakness.

## Python 3 keeps breaking things

Looking at CPython's own issue tracker, migration issues peaked in 2020 and then fell. But a steady stream of breaking changes and deprecations continues inside Python 3, and breaking-change issues peaked in 2024. Migration tooling isn't a one-off bridge; it's permanent infrastructure.

## What it doesn't do

- The scanner follows data only within one file. When bytes travel through callbacks in other files it gives up, so 494 candidates are still unreviewed. My defect count is a minimum.
- It missed at least one real defect that a human found, because the decode was in a different function from where the bytes came in.
- The 31 projects weren't random. Many handle a lot of raw bytes, so the defect rate may be higher than in typical projects.

## What I took from it

- Migration is a phase that lasts years. Tools must let one codebase run on both versions.
- Syntax is easy to automate. Behaviour isn't, and it needs data-flow analysis that works across files.
- A firm deadline gets things done.
- Be suspicious of any error handler that can never fail.

[Read the full paper](/papers/python-2-to-3-migration-kiche-2026.pdf).
