# Project Setup Scripts

Create a new project from this repository:

```bash
./scripts/create-project.sh ../my-project
```

The target directory must be empty. The command runs the three setup steps in order:

1. `scripts/setup/01-bootstrap.sh` installs Bun when missing, scaffolds React, TypeScript, and Oxlint with Vite, initializes Git, and removes the template assets.
2. `scripts/setup/02-git-hooks.sh` installs Commitlint and Lefthook, copies their configuration, and installs the `commit-msg` hook.
3. `scripts/setup/03-tailwind.sh` installs Tailwind CSS, configures Vite and the TypeScript path alias, and verifies with lint and build.

Each setup script accepts an optional project directory argument and can run from inside the target project without arguments. Set `FORCE=1` to overwrite existing Commitlint or Lefthook configuration.
