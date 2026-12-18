# API Contract

`openapi.json` is a pinned snapshot of the VCC Inside OpenAPI used by the
Task/Issue and Project blocks.

- Source repository: `0xd33p/vcc-inside`
- Source commit: `42eea253d4cf418f4c9ca03f14fa7ff6c626750a`
- Source issue: `0xd33p/vcc-inside#518` (PR `#519`)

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
endpoints.
