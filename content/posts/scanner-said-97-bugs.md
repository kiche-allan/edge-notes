---
title: "My scanner said I had 97 bugs. It had 6."
dek: "What a wrong number taught me about checking my own research tool."
section: tech
series: python-migration-study
part: 2
date: 2026-12-15
topics: [Research, Python]
cover: tech-desk
---

I spent the last few months studying what happens to Python code after it has been migrated from Python 2 to Python 3. The question was simple: do projects that finished migrating still contain code that breaks under Python 3?

My first attempt was inconsistent. I used pattern matching on some projects and data-flow analysis on others, so the results couldn't be compared. My supervisor pointed this out, and she was right. I went back and wrote one scanner and ran the same one on every project.

## How the scanner works

It combines two ideas, because neither works alone.

The first is a list of 40 patterns. I built it by going through the Python 3 changelog and asking one question: which code was correct in Python 2 and silently becomes wrong in Python 3, with no syntax error? Examples are `.decode()` on bytes, `map()` returning an iterator, and `/` giving a float. A pattern tells me where to look. But `.decode()` appears everywhere, and most uses are harmless, so patterns alone drown you in false alarms.

The second is data flow. For each hit, the scanner walks back through the file and asks whether the value really came from bytes, such as a file opened in binary mode or a socket read. That tells me whether the hit matters. Data flow alone has no starting points, so it needs the patterns.

A hit is **confirmed** if the chain from bytes to the pattern is unbroken. It is a **candidate** if the chain breaks at a function or file boundary. It is a **false positive** if there are no bytes anywhere in the file.

## The day it gave me 97

I ran it on 13 more projects and it reported 97 confirmed bugs. That looked like a strong result.

I didn't trust it, so I opened the lines behind the numbers. Nearly all of them were things like `from __future__ import print_function` and `from io import StringIO`. Those lines are the fix. The scanner was matching the names of the old things and calling the cure the disease.

I told it that `__future__` imports and correct Python 3 imports are never bugs. The 97 dropped to 6. Then I re-ran all the projects on the same version, so the comparison stayed fair.

It happened again on the next batch, in a new form. `from six import StringIO` and `try: ... except ImportError` fallbacks were being counted as bugs in two projects. A one-line view couldn't see the `try/except` guard around the import, so I widened what the scanner reads to a few lines of context. Both projects went to zero.

## What I took from it

A large number from a tool is a reason to check, not a reason to celebrate. If I had reported 97, it would have been wrong, and the whole paper would have rested on it.

I also learned to be honest about limits. The scanner only follows data inside one file, so it misses bugs where the bytes are read in one file and decoded in another. In one project it left 229 cases unresolved for exactly that reason. I reported that as a limitation instead of hiding it, and it is my main argument for what to build next.

In the end, the scanner confirmed 16 real bugs in 10 of 31 projects. The other 21 were clean, and I report those too. A scanner that never comes back clean tells you nothing.

[Read the full paper](/papers/python-2-to-3-migration-kiche-2026.pdf) · [The study, explained](/tech/python-2-to-3-what-is-still-broken)
