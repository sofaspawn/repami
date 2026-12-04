---
title: pxlate
seoTitle: pxlate, image processing in Rust and WebAssembly
description: A Rust image-processing experiment that brings palette-based pixel art to the browser through WebAssembly.
technologies: [Rust, WebAssembly]
order: 30
status: CLI and browser prototype
repository: https://github.com/sofaspawn/pxlate-web
demo: https://pxlate-web.vercel.app/
demoLabel: Try the browser demo
---

## From CLI to browser

I started pxlate as a [Rust command-line tool](https://github.com/sofaspawn/pxlate) for turning pictures into pixel art. The browser version gave me a second problem to work through: running the image processing locally while keeping the interface easy to try.

## Image pipeline

JavaScript passes the uploaded image bytes, a pixel size, and a palette choice to Rust through WebAssembly. Rust decodes the image, works on a smaller grid, and optionally maps each pixel to a palette colour using a weighted RGB distance. Nearest-neighbour enlargement keeps the blocks sharp. The browser receives a PNG data URL for the preview.

Working at a smaller resolution reduces the number of pixels that need palette comparisons. Decoding, resizing, encoding, and copying image data across the WebAssembly boundary all contribute to the time a user waits. Those stages are worth measuring separately when tuning the full pipeline. The [Rust implementation](https://github.com/sofaspawn/pxlate-web/blob/main/src/lib.rs) shows the current approach.
