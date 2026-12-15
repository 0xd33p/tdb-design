# Tailwind CSS Install

```bash
bun add -d tailwindcss @tailwindcss/vite
```

Add to `vite.config.ts`:

```diff
+import { resolve } from 'node:path'
+import tailwindcss from '@tailwindcss/vite'
 ...
-  plugins: [react()],
+  plugins: [react(), tailwindcss()],
+  resolve: {
+    alias: {
+      '@': resolve(import.meta.dirname, './src'),
+    },
+  },
```

Add to `src/index.css`:

```css
@import 'tailwindcss';
```

Add to `tsconfig.app.json` and `tsconfig.json` under `compilerOptions`:

```json
"paths": {
  "@/*": ["./src/*"]
}
```

Verify the setup:

```bash
bun run build
bun run lint
```
