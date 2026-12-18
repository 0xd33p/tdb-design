# API Contract

`openapi.json` is a pinned snapshot of the VCC Inside OpenAPI used by the
Task/Issue and Project blocks.

- Source repository: `0xd33p/vcc-inside`
- Source commit: `42eea253d4cf418f4c9ca03f14fa7ff6c626750a`
- Source issue: `0xd33p/vcc-inside#518` (PR `#519`)
- Task/Issue reference: [`task-api.md`](task-api.md) and
  [`task-issues-01.md`](task-issues-01.md), with option values in
  [`options/task.json`](options/task.json) and payload samples in `samples/`
- Project reference: [`project-api.md`](project-api.md) and
  [`project-issues-01.md`](project-issues-01.md), with option values in
  [`options/project.json`](options/project.json) and payload samples in
  `samples/`

## Refresh

From the `tdb-design` repository root, with a `vcc-inside` checkout beside it:

```bash
git -C ../vcc-inside fetch origin
git -C ../vcc-inside checkout --detach <source-commit>
(
  cd ../vcc-inside/backend
  FASTAPI_ENV=development uv run python -c "import app.main, json; print(json.dumps(app.main.app.openapi(), indent=2, ensure_ascii=False))"
) > contracts/openapi.json
```

Replace `<source-commit>` with the commit being snapshotted, update the source
commit above, and run `bun run check:contract` to verify the required Task and
Project operations, response schemas, schema properties and supporting
endpoints, plus Task and Project option values and sample payloads.
