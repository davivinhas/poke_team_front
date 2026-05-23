# AGENTS.md — poke_team_front

## Project structure

```
app/
├── lib/              # Shared utilities (cn, hooks, etc.)
├── components/       # Generic UI primitives (compound components, named exports)
│   └── ui/           # Low-level primitives: input, button, dialog, etc.
├── features/         # Feature-based modules
│   └── <feature>/
│       ├── components/   # Feature-specific components
│       ├── hooks/        # Feature-specific hooks
│       └── utils/        # Feature-specific utilities
└── routes/           # React Router v7 routes
```

## Conventions

- **Named exports** — always use named exports, never `export default` for components.
- **Compound components** — use dot notation parent + subcomponents (e.g. `Input.Root`, `Input.Icon`). Each compound component lives in its own folder (`components/ui/<name>/`) with one file per subcomponent plus `index.ts` re-exporting all. Export each subcomponent individually as well.
- **Tailwind Merge** — use the `cn()` utility from `~/lib/utils` for conditional class merging.
- **Imports** — use `~/*` alias (maps to `app/`).

## Patterns

- **`cn(...inputs)`** — wraps `clsx` + `tailwind-merge` for conditional Tailwind classes.
- **`forwardRef`** — all input-like primitives forward refs.
- **`displayName`** — set displayName on forwardRef components.

## Commands

- `npm run dev` — start dev server
- `npm run build` — production build
- `npm run typecheck` — type check
