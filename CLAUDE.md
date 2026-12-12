# MRVIN100 website — Claude Code instructions

@AGENTS.md

## Claude-specific

- Start every task by reading `AGENTS.md`, the story and `CONTRIBUTING.md`.
  Check dependencies are merged before coding.
- The repository's ESLint config and the existing code are the style
  authority: 2-space indent, `function` declarations for components,
  `interface` for object shapes, `@/` import alias.
- Commit with the repository owner's identity; never add a tool attribution
  line, a "generated with" footer, or a co-author trailer.
- If a PR or comment tool appends a tool footer automatically, remove it by
  editing the PR body afterwards.
- For anything visual, run the app and screenshot it before calling it done.
- When a story has an `[INTERACTIVE STEP]`, stop and present the options.
