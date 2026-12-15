# Project Setup Scripts

Create a new project from this repository:

```bash
./scripts/create-project.sh ../my-project
```

The target directory must be empty. The command runs the five setup steps in order:

1. `scripts/setup/01-bootstrap.sh` installs Bun when missing, scaffolds React, TypeScript, and Oxlint with Vite, initializes Git, and removes the template assets.
2. `scripts/setup/02-git-hooks.sh` installs Commitlint and Lefthook, copies their configuration, and installs the `commit-msg` hook.
3. `scripts/setup/03-tailwind.sh` installs Tailwind CSS, configures Vite and the TypeScript path alias, and verifies with lint and build.
4. `scripts/setup/04-shadcn.sh` initializes shadcn with Base UI and the Rhea preset, adds every component, keeps the generated UI files ignored by Git, removes the unused React import from ScrollArea, and verifies with lint and build.
5. `scripts/setup/05-storybook.sh` installs Storybook with the Vitest and accessibility addons, configures the Storybook Vitest browser project, removes the generated demo stories, and verifies with lint, build, and Storybook build.

Each setup script accepts an optional project directory argument and can run from inside the target project without arguments. Set `FORCE=1` to overwrite existing Commitlint or Lefthook configuration.
