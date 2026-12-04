---
title: Clueminati 3.0
seoTitle: Clueminati 3.0, the CodeChef VIT event platform
description: CodeChef VIT’s treasure-hunt platform, with team registration, QR-based challenges, and scorekeeping in Next.js and MongoDB.
technologies: [TypeScript, Next.js, MongoDB]
order: 40
status: Deployed university event platform
repository: https://github.com/CodeChefVIT/clueminati-2025
demo: https://clueminati.codechefvit.com/
demoLabel: Visit the event site
---

## Software for a live event

Clueminati is CodeChef VIT’s treasure hunt. The event had over 1,000 participants. Players can create or join teams, scan QR codes for challenges, and submit answers. Organisers use separate views to manage teams and scoring. The live event meant registration, question delivery, and scorekeeping all had to fit the same workflow.

## How it works

Next.js route handlers expose the event’s HTTP APIs, with MongoDB backing users, teams, and submissions. The application distinguishes participants, core members, and admins, with role-specific routing and permissions. Team state connects the participant’s progress to what organisers see.

## My contributions

I worked on [team submission history](https://github.com/CodeChefVIT/clueminati-2025/pull/17), [team identifiers](https://github.com/CodeChefVIT/clueminati-2025/pull/44), and [question delivery](https://github.com/CodeChefVIT/clueminati-2025/pull/46). I also wrote the [contributor guide](https://github.com/CodeChefVIT/clueminati-2025/pull/92). Changes to one API could show up in both the participant experience and the tools organisers depended on, which made it important to account for how teams were represented across the app.
