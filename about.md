# About Wickra Terminal

Wickra Terminal is a streaming trading terminal built on the Wickra core: live
charts, order-book, tape and 497 streaming indicators, with a native **TUI** and a
**Web** front-end as two renderers over the same logic. One data-driven core, N
front-ends — they are separate programs, not two modes of one binary.

## What makes it different

- **One core, two renderers.** `terminal-core` folds market events into an O(1)
  `AppState` and turns panels into view-models (values, series, colours) — never
  renderer commands. The TUI maps a view-model to a ratatui widget; the Web app maps
  the *same* view-model to a canvas draw.
- **Pluggable data sources.** The `DataSource` trait is an activatable module: `Live`
  (the wickra-exchange layer over the ten largest venues), `Replay` (a recorded feed
  with time-machine seek), `Manual` (host-fed, which is how the browser bridges its
  own WebSocket), or `Synth` (a deterministic synthetic feed for demos and tests).
- **The config is data.** A `Config` names the sources and the panel layout as JSON,
  so it crosses the C ABI and WASM unchanged.
- **Deterministic core.** The frame is a pure function of the feed, byte-identical
  across all ten bindings and both build profiles.

## Why it exists

Every trading front-end re-implements the same plumbing — book, tape, indicators,
layout. Wickra Terminal defines that surface once, in Rust, as a JSON-over-C-ABI data
API (`Terminal::command_json`), and exposes it to Rust, Python, Node.js, WASM and —
over a C ABI — C, C++, C#, Go, Java and R, so a developer in any language builds their
own front-end on the same core.

## Open source

The core, the ratatui TUI and the web front-end share
[one repository](https://github.com/wickra-lib/wickra-terminal). License:
[MIT](https://github.com/wickra-lib/wickra-terminal/blob/main/LICENSE-MIT) or
[Apache-2.0](https://github.com/wickra-lib/wickra-terminal/blob/main/LICENSE-APACHE).

## Disclaimer

Live execution is opt-in and testnet-first; what you see on a chart is data, not a
recommendation.
The [Wickra disclaimer](https://wickra.org/about#disclaimer) applies.
