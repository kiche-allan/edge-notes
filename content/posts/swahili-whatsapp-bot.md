---
title: "Teaching a WhatsApp bot to answer in Swahili, out loud"
dek: "A voice-note assistant over Kenya's Data Protection Act: what worked, what didn't."
section: tech
date: 2026-10-06
series: building-sauti-ya-sheria
part: 2
topics: [Build log, Swahili NLP, RAG, Kenyan law]
cover: phone
---

Sauti ya Sheria answers questions about Kenya's Data Protection Act 2019, in Swahili, by voice. Someone sends a WhatsApp voice note; Whisper transcribes it, multilingual retrieval finds the clause, and the answer goes back as audio.

## The pipeline

A voice note arrives through the WhatsApp Business API. Whisper turns it into Swahili text. A multilingual embedding model searches the Act, which is chunked by section so every answer can point to its clause. A small language model writes a short answer in plain Swahili, and text-to-speech reads it back as a voice note. End to end it takes about eight seconds on a modest server.

## What didn't work

The first version translated everything to English, searched, then translated back. It was slow, and it lost meaning both ways: "data controller" came back as something closer to "the boss of the files". Searching in Swahili directly, with a multilingual model, fixed most of it. Sheng in voice notes is still hard, and that is the next problem.
