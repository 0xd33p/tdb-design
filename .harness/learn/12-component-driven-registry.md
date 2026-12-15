# Component Driven Registry

Map the Component Driven layers to the repository:

```text
src/components/ui/          # shadcn primitives
registry/components/        # combine primitives into reusable components
registry/blocks/            # assemble pages from components
registry.json               # one registry catalog
```

Create one folder and `registry.json` per component. Keep `target` paths on the
consumer aliases so components install without hardcoding `src/components`:

```json
{
  "$schema": "https://ui.shadcn.com/schema/registry-item.json",
  "items": [
    {
      "name": "data-table",
      "type": "registry:component",
      "files": [
        {
          "path": "data-table.tsx",
          "type": "registry:component",
          "target": "@components/data-table/data-table.tsx"
        }
      ]
    }
  ]
}
```

Include every item registry from the root catalog:

```json
{
  "$schema": "https://ui.shadcn.com/schema/registry.json",
  "name": "kit-registry",
  "homepage": "https://github.com/0xd33p/kit-registry",
  "include": [
    "registry/components/data-table/registry.json",
    "registry/blocks/dashboard-01/registry.json"
  ]
}
```

Keep block content in `data.json`; the block parses and validates it with zod in
`schema.ts`, maps icon names through `icons.tsx`, and passes props to reusable
components:

```tsx
const defaultData = dashboardDataSchema.parse(rawData)

export function Dashboard01({ data = defaultData }: Dashboard01Props) {
  return (
    <SidebarProvider>
      <AppSidebar variant="inset" brand={data.brand} />
      <SidebarInset>
        <SiteHeader title={data.header.title} />
        <SectionCards items={data.cards} />
        <ChartAreaInteractive {...data.chart} />
        <DataTable data={data.table} />
      </SidebarInset>
    </SidebarProvider>
  )
}
```

Group Storybook stories by layer and purpose instead of creating preset variants:

```tsx
const meta = preview.meta({
  title: "Component/Application/Data Table",
  component: DataTable,
})
```

Add the registry layer check:

```bash
bun run check:registry
```

Enforce the checks in `scripts/check-registry.ts` for component imports, effects
and hardcoded colors/preset tokens. Verify the registry and test the install flow:

```bash
bunx tsc --noEmit -p tsconfig.app.json
bun run lint
bun run build
bun run registry:build
npx storybook tools test run
```

```bash
npx shadcn@latest add 0xd33p/kit-registry/data-table
npx shadcn@latest add 0xd33p/kit-registry/dashboard-01
```
