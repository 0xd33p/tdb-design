# Storybook Install

Initialize Storybook for React and Vite without default features:

```bash
bunx storybook@latest init --type react --builder vite --package-manager bun --no-dev --no-features --yes --disable-telemetry
```

Add the Vitest interaction testing addon:

```bash
bunx storybook@latest add @storybook/addon-vitest --package-manager bun --yes --disable-telemetry
```

Add the accessibility addon:

```bash
bunx storybook@latest add @storybook/addon-a11y --package-manager bun --yes --disable-telemetry
```

Remove the generated demo stories and Storybook output:

```bash
rm -rf src/stories debug-storybook.log storybook-static
```

Update `vite.config.ts` to register the Storybook Vitest browser project:

```diff
+/// <reference types="vitest/config" />
 import { resolve } from 'node:path'
 ...
 import { defineConfig } from 'vite'
+import { storybookTest } from '@storybook/addon-vitest/vitest-plugin'
+import { playwright } from '@vitest/browser-playwright'
 ...
   resolve: {
     alias: {
       '@': resolve(import.meta.dirname, './src'),
     },
   },
+  test: {
+    projects: [
+      {
+        extends: true,
+        plugins: [storybookTest({ configDir: resolve(import.meta.dirname, '.storybook') })],
+        test: {
+          name: 'storybook',
+          browser: {
+            enabled: true,
+            headless: true,
+            provider: playwright({}),
+            instances: [{ browser: 'chromium' }],
+          },
+        },
+      },
+    ],
+  },
```

Verify the setup:

```bash
bun run lint
bun run build
bun run build-storybook
```
