# Foundation

Source of truth shared with the VCC Inside frontend.

```text
tokens.css          # Tailwind v4 theme tokens and base layer
versions.json       # pinned UI, runtime and toolchain package versions
tsconfig.base.json  # shared TypeScript compiler options
vite.shared.ts      # shared React and Tailwind Vite plugins
aliases.json        # shadcn and TypeScript alias contract
```

In tdb-design, run `bun run check:foundation` after changing versions or aliases.
Consumers run their own foundation check against the synced files, for example VCC runs `bun run tdb:check`.
