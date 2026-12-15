# Bun & Vite Install

```bash
curl -fsSL https://bun.sh/install | bash
```

Check that Bun is installed and print its version:

```bash
bun --version
```

```bash
# Scaffold source code in an empty directory
bun create vite .
# Select a framework: -> React
# Select a variant: -> TypeScript
# Which linter to use? -> Oxlint
# Add Vite DevTools? -> No
```

```bash
git init
```

Remove the Vite template assets and boilerplate:

```bash
rm -rf src/assets src/App.css public
```

Replace `src/App.tsx` with an empty component:

```tsx
function App() {
  return null
}

export default App
```

Remove the favicon `<link>` from `index.html` and clear `src/index.css`.
