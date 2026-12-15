# Dashboard Block

Fetch the shadcn `dashboard-01` reference block while developing the registry:

```bash
npx shadcn@latest add dashboard-01 --yes --overwrite
```

Move its reusable pieces into `registry/components/`, assemble the page in
`registry/blocks/dashboard-01/`, and keep only `data.json` editable as described
in `12-component-driven-registry.md`. Do not keep the raw `src/components/*.tsx`
or `src/app/dashboard/` copies in the final tree.

Verify the registry structure:

```bash
bun run lint
bunx tsc --noEmit -p tsconfig.app.json
bun run check:registry
```
