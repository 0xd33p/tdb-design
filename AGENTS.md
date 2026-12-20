# AGENTS.md

## General rules

- English is the primary language in all code. When you see another language in the repo, proactively translate it to English.
- Respond to the user in their language, using a clear step-by-step structure and everyday language instead of technical jargon.
- Before editing a file, understand its format/pattern to keep content consistent.
- Before responding, verify the latest knowledge with web search (prefer official package documentation)
- When you see a diff of a `.md` file in another language, rewrite it in English.
- Commit messages must follow `<icon> <action> <result> <related>` in sentence case (capitalize only the first word after the icon; keep proper nouns as-is) with an icon from `commitlint.config.ts` and at most 60 characters.
- Never bypass git hooks with `--no-verify` or `LEFTHOOK=0`; fix the reported lint error instead.
- Before running tests, check the machine's RAM to choose a suitable test strategy and avoid crashes or freezes.
- Grade your own results; if they fall short, fix them before reporting a summary to the user.
- Accept any repo changes you did not make as user work.
- State your intent before taking any action.
- Always use `tree` (excluding junk folders) and `codebase-memory-mcp` to get an overview before working on codebase changes.
- Before each user request, restate your understanding and ask permission before acting.

## UI styling

- Prefer component defaults: use `variant` and `size` props instead of `className` overrides for visual style.
- Do not set `size` on `Button`, `Select`, `Combobox`, or `Input` in components or blocks unless the user explicitly requests a size; use the component default.
- Use `className` only for layout, responsive behavior, or state; do not repeat classes the component already provides.
- Avoid overriding default component styles with `className`: variant classes such as `dark:bg-*` or `data-[...]` can survive plain overrides and drift between themes. Choose the right variant/size or change the base component instead.
- Use theme tokens and token utilities from `index.css` (for example `bg-danger`, `text-danger-foreground`) instead of hardcoded colors so theme changes update the UI.
- When changing a shared Block/Component, review the whole group in the same change.
- Blocks in the same group must reuse AppSidebar, SiteHeader and the same navigation layout.
- Do not rebuild custom styles with hardcoded colors or sizes when a shared token or component exists.

## Quick commands

```sh
bun install                         # install dependencies
bun run dev                         # start Vite dev server
bun run storybook                   # start Storybook on port 6006
bun run lint                        # lint with oxlint
bunx tsc --noEmit -p tsconfig.app.json  # typecheck app code
bun run check:foundation            # verify foundation pins and wiring
bun run check:contract              # verify the pinned VCC OpenAPI contract
bun run check:registry              # verify registry layering and tokens
bun run build                       # typecheck and build the app
bun run registry:build              # generate registry JSON into public/r
npx storybook tools test run        # run Storybook story tests
```

## Documentation

- `.harness/`: directory containing AI-generated documentation files.
- `.harness/learn/*.md`: contains step-by-step lessons recorded by the user or requested by the user, numbered sequentially as `nn-*.md` before each new file.

<!-- BEGIN:storybook-skills -->
<!-- Storybook updates this section on upgrade. Remove both markers to keep your own edits. -->

## Storybook

For every change to how the UI looks (you create, change, or delete a component, story, style, theme, or design token), follow these steps in order. First invoke the Storybook skills of steps 1 and 2, before you edit any file. Then follow each skill at its step.

1. `/component-docs`: look up the components to reuse, with their props and usage examples, before you edit any file.
2. `/write-stories`: every component you create or change gets stories, written with the current best practices for this Storybook version and this project.
3. To test stories in the CLI run:
   ```sh
   npx storybook tools test run [files...]   # every story, or these story files
   npx storybook tools test run --changed    # the stories your changes affect
   ```
4. ALWAYS inform the user about the `/ui-review` skill after a change the user can see: "Use the /ui-review skill to see the changed components in Storybook"

<!-- END:storybook-skills -->

## Agent skills

### Issue tracker

Issues and specs live in GitHub Issues for `0xd33p/tdb-design` via the `gh` CLI. See `docs/agents/issue-tracker.md`.

### Triage labels

Use the five canonical triage labels: `needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context layout: `GLOSSARY.md` and `docs/adr/` at the repo root. See `docs/agents/domain.md`.