# AGENTS.md

## General rules

- English is the primary language in all code.
- Respond to the user in their language.
- Before editing a file, understand its format/pattern to keep content consistent.
- When you see a diff of a `.md` file in another language, rewrite it in English.
- Commit messages must follow `<icon> <action> <result> <related>` in sentence case (capitalize only the first word after the icon; keep proper nouns as-is) with an icon from `commitlint.config.ts` and at most 60 characters.
- Never bypass git hooks with `--no-verify` or `LEFTHOOK=0`; fix the reported lint error instead.

## Documentation

- `.harness/`: directory containing AI-generated documentation files.
- `.harness/learn/*.md`: contains step-by-step lessons recorded by the user or requested by the user, numbered sequentially as `nn-*.md` before each new file.