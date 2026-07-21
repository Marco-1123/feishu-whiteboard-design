# Feishu Whiteboard Design Director

A focused design-system Skill for editable Feishu/Lark whiteboards.

![Six curated visual systems](docs/style-gallery.svg)

It automatically chooses a professional visual language, then works with the native
`lark-whiteboard` Skill for content reasoning, drawing, Feishu writing and live verification.
It does **not** replace the native whiteboard engine and does **not** summarize source material.

## What it adds

- Six curated work-oriented visual systems.
- Deterministic color roles and semantic color rules.
- Typography, spacing, geometry and composition guidance.
- Automatic selection with a safe Feishu-blue default.
- A strict two-Skill handoff that keeps content complete.

## Install

```bash
npx skills add Marco-1123/feishu-whiteboard-design --skill feishu-whiteboard-design
```

Also install and authenticate the official Feishu/Lark CLI Skills so `lark-whiteboard` is available.

## Use

Ask an Agent to create a polished Feishu whiteboard or OnePage. The Agent should use
`feishu-whiteboard-design` first and `lark-whiteboard` second. Users do not need to choose a style;
the Skill selects one automatically unless a style is explicitly requested.

## Included styles

`Feishu Blue` · `Apple Studio` · `Linear Command` · `Editorial Data` · `Jade Operations` · `Cobalt Signal`

## Project boundary

This repository contains no historical renderer, content budget, scene template or legacy version.
It is intentionally limited to visual direction and native-whiteboard coordination.
