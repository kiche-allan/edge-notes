---
title: "Retrieval over Kenyan law: a RAG stack that cites its sources"
dek: "Chunking, grounding and refusing to answer when the text does not say."
section: tech
date: 2026-09-12
topics: [Build log, RAG, Kenyan law]
cover: law-gavel
---

The compliance assistant answers questions on the Data Protection Act and AML/CFT rules for fintechs. Every answer shows the clause it came from, side by side. The stack is FastAPI, FAISS and Ollama, with a Next.js front end and PostgreSQL.

## Grounding

The Act is split by section and subsection, never by a fixed number of words, so a chunk is always a clause a lawyer would recognise. Each answer must quote at least one retrieved clause, and if the best match scores below a threshold the assistant says it can't find this in the text instead of guessing. On a test set of 120 questions from compliance officers, that rule cut wrong answers by more than half, at the cost of saying "I don't know" a little more often. For a legal tool, that is the right trade.
