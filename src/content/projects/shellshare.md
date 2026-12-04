---
title: ShellShare
seoTitle: ShellShare, peer-to-peer file sharing in Rust
description: A Rust CLI for tracker-based peer discovery and direct TCP file transfers, built with GDG VIT.
technologies: [Rust, TCP]
order: 20
status: University project
repository: https://github.com/GDGVIT/p2p-share-backend
demo: https://github.com/GDGVIT/p2p-share-backend/blob/dev/shellshare_demo.mp4
demoLabel: Watch repository demo
---

## Why peer-to-peer?

I wanted to understand what sits between a command like “download this file” and two processes actually exchanging bytes. ShellShare made that concrete with a Rust CLI and separate tracker and peer processes.

## Discovery and transfer

The tracker indexes filenames and the peer addresses that advertise them. A peer asks the tracker where a file is, then opens a separate TCP connection to a peer that has it. The CLI exposes upload, download, and list commands. Keeping discovery separate from the transfer makes the protocol easier to reason about, while making the tracker a dependency whenever a peer needs to find a file.

The checked-in listeners bind to loopback. That makes the local demo easy to run and scope, while deployment across machines would require changes to address binding and discovery. It is a networking prototype.

## My contributions

I contributed the [tracker and peer CLI entry points](https://github.com/GDGVIT/p2p-share-backend/pull/3), worked through [end-to-end functionality fixes](https://github.com/GDGVIT/p2p-share-backend/pull/5), and added the repository demo. The project made me pay attention to both sides of a connection and the assumptions each side makes about the other.
