# Shadcn UI Install

Initialize shadcn with Base UI and the Rhea preset:

```bash
bunx --bun shadcn@latest init -t vite -b base -p rhea -y
```

Add all components and overwrite generated files:

```bash
bunx --bun shadcn@latest add --all --overwrite -y
```

Keep the generated UI components tracked by Git by removing any ignore entry for them from `.gitignore`:

```diff
-# Don't publish
-src/components/ui/*
```

Remove the unused namespace import from `src/components/ui/scroll-area.tsx`:

```diff
-import * as React from "react"
 import { ScrollArea as ScrollAreaPrimitive } from "@base-ui/react/scroll-area"
```

Verify the setup:

```bash
bun run lint
bun run build
```
