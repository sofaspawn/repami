---
title: Signalpost
seoTitle: Signalpost, evidence-backed company lookup in Python
description: A deterministic Python lookup for Norwegian company records, with per-fact source links and offline tests for upstream failures.
technologies: [Python]
order: 50
status: Hackathon prototype
repository: https://github.com/sofaspawn/signalpost_agent
---

## Make each claim traceable

I built Signalpost to turn an organisation number into a small set of official company facts that someone could audit. It validates the number before making network requests, checks the returned identity, and records where each fact came from.

## Treat missing data as a real outcome

A missing company, a sparse registry response, an identity mismatch, and an upstream outage are separate outcomes. The live lookup also keeps its results separate from the repository’s dated data snapshot. Offline tests mock the registry responses so those failure cases can be reproduced without live calls.

Signalpost uses ordinary Python and explicit rules. It gave me a concrete example of where deterministic checks are useful around model-assisted workflows, and a starting point for thinking about which failures an evaluation should distinguish.
