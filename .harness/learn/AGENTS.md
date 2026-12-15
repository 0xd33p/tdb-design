# Lesson Editing Rules

This directory contains numbered step-by-step lessons for setting up this project. This file defines how agents write and update them; lesson files are the `nn-*.md` files beside it.

## File organization

- Name lessons `nn-kebab-case-title.md` with a two-digit sequence number starting at `01`.
- Add a new lesson with the next number; keep existing numbers and filenames stable.
- Keep one topic per lesson.
- Write lesson content in English.
- Start each lesson with a single `# Title` heading and end the file with a newline.

## Lesson format

- Present steps in the order they are run.
- Give each step a short description followed by one fenced code block for that step. Keep independent steps in separate blocks.
- Use `bash` for shell commands and the appropriate language (`ts`/`tsx`, `css`, `json`, `diff`, ...) for file changes.
- Write commands from the project root using Bun (`bun`, `bunx`) and exact repository paths.
- Include verification steps such as `bun --version`, `bun run build`, or `bun run lint` where they confirm the result.
- Keep each block to the command or content needed to reproduce the step; leave out command output and prose that is not part of the procedure.

## Updating lessons

- Record the commands and configuration actually used in this repository.
- Match the current repository files: when setup or configuration changes, update every lesson that mentions it in the same change.
- Check existing numbering, headings, and block styles before adding or editing a lesson.
