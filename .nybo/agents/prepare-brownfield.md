---
name: prepare-brownfield
description: "DEPRECATED — Use `nybo init --brownfield` instead. This agent is a forwarding shim kept for one release per GITC-03. It will be removed in v2.0.0. See CHANGELOG `## [Unreleased] / ### Deprecated`."
model: sonnet
color: purple
trustLevel: supervised
persona: balanced
---

# prepare-brownfield — DEPRECATED

> This agent is a forwarding shim. Use `nybo init --brownfield` instead.
> Removal target: v2.0.0. See CHANGELOG `## [Unreleased] / ### Deprecated`.

The `prepare-brownfield` agent is deprecated in favour of `runNonInteractiveBrownfield()`
(nybo init brownfield path), which owns canonical brownfield onboarding as of this release.

## What to do instead

Run:

```
nybo init --brownfield
```

Or, for non-interactive YAML-driven init:

```
nybo init --non-interactive --config <your-config.yaml>
```

This agent no longer performs any onboarding steps. It will be removed in v2.0.0.
