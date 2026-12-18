# Project Options and `project-01` Mapping

Option values, the `project-01` shape mapping and sample payloads for the VCC
Project API. See [`project-api.md`](project-api.md) for endpoints and
request/response fields, and [`README.md`](README.md) for the pinned snapshot
source and refresh steps.

- Option values: [`options/project.json`](options/project.json)
- Sample payloads: [`samples/project-list.json`](samples/project-list.json),
  [`samples/project-detail.json`](samples/project-detail.json),
  [`samples/project-members.json`](samples/project-members.json),
  [`samples/project-expenses.json`](samples/project-expenses.json),
  [`samples/project-risks.json`](samples/project-risks.json)
- Validation: `bun run check:contract`

## Option values

The checked option file [`options/project.json`](options/project.json) lists
values used by the `project-01` block. `bun run check:contract` compares them
with the OpenAPI enums and verifies the label and people sources.

### Project statuses (`ProjectStatus`)

| Value | Label |
| --- | --- |
| `backlog` | Backlog |
| `planned` | Planned |
| `in-progress` | In Progress |
| `paused` | Paused |
| `completed` | Completed |
| `canceled` | Canceled |

### Priorities (`ProjectPriority`)

Values: `none` (No priority), `urgent` (Urgent), `high` (High), `medium`
(Medium), `low` (Low). Default is `medium`.

### Health values (`ProjectHealth`)

Values: `on-track` (On track), `at-risk` (At risk), `off-track` (Off track).
Default is `on-track`.

### Dependency types (`ProjectDependencyType`)

Values: `blocked-by` (Blocked by) and `blocking` (Blocking). `blocked-by` means
this project waits on the referenced project; `blocking` means the referenced
project waits on this project.

### Issue statuses (`TaskStatus`)

Values: `backlog`, `todo`, `in-progress`, `blocked`, `review`, `done`,
`canceled`. `blocked` and `review` are VCC additions; the project issue list
options should include all Task statuses used by the workspace, not only the
shared five from the sample `data.json`.

### Risk levels and statuses

- `RiskLevel`: `low` (Low), `medium` (Medium), `high` (High).
- `RiskStatus`: `open` (Open), `mitigated` (Mitigated), `closed` (Closed).

### Sources for options

- **Labels**: `GET /labels/` returns `LabelsPublic` of `LabelPublic`
  `{id, name, color, description, creator_id, created_at, task_count, can}`. Use
  `value = id`, `label = name`. Label colors use the same values as
  [`options/task.json`](options/task.json); the block's `IssueOption.color`
  accepts `accent`, `danger` or `muted`, so map `danger` to `danger`, `neutral`
  to `muted`, and other VCC colors to `accent` or omit `color`.
- **People**: `GET /tasks/assignees` lists assignable accounts as `AssigneePublic`
  `{id, name, gender, avatar_url, kind}`. Use `id` as the option ID, `name` as
  the label, `avatar_url` as `avatarUrl`, and map `kind` from `UserKind`
  (`human`, `ai`) to `person` or `bot`. Include project members
  (`GET /projects/{id}/members`, `MemberPublic.user_id/name/avatar_url`), owner
  and lead snapshots (`owner_*`, `lead_*`), issue assignees, comment authors,
  event actors and `created_by` in the same `people` list when they are
  referenced by the view and not returned by `/tasks/assignees`.

## Mapping to the `project-01` shape

`project-01` (`registry/blocks/project-01/schema.ts`) is a design-block shape,
not the API shape. Map it as follows.

### List options

| Block field | API source |
| --- | --- |
| `projectStatuses` | `options/project.json` `projectStatuses` |
| `healthOptions` | `options/project.json` `healthValues` |
| `issueStatuses` | `options/project.json` `issueStatuses` (Task statuses, including `blocked` and `review`) |
| `priorities` | `options/project.json` `priorities` |
| `labelOptions` | `GET /labels/`: `value = LabelPublic.id`, `label = LabelPublic.name`; omit `group` because the API has no label groups; map colors as above |
| `people` | `GET /tasks/assignees` plus referenced project members, owner, lead, issue assignees, comment authors, event actors and creators: `id`, `name`, `avatarUrl = avatar_url`, `kind = person` or `bot` |

### `Project` from `ProjectPublic`

| Block field | API source |
| --- | --- |
| `id` | `ProjectPublic.id` |
| `name` | `ProjectPublic.name` |
| `summary` | `ProjectPublic.summary ?? ""` |
| `status` | `ProjectPublic.status` |
| `priority` | `ProjectPublic.priority` (never null; `none` means no priority; the block accepts null) |
| `health` | `ProjectPublic.health` |
| `lead` | `ProjectPublic.lead_id` or null; matches `people[].id` |
| `members` | `MemberPublic[].user_id` from `GET /projects/{id}/members`; list previews use `ProjectPublic.members[].user_id` (first 5 sorted by name) |
| `startDate` | `ProjectPublic.start_date` or null |
| `targetDate` | `ProjectPublic.target_date` or null |
| `labels` | `ProjectPublic.labels[].id`; matches `labelOptions[].value` |
| `dependencies` | `ProjectPublic.dependencies[]`: `{type, projectId: project_id}`; values match `dependencyTypes` |
| `description` | `ProjectPublic.description ?? ""` |
| `milestones` | `ProjectPublic.milestones[]`: `{id, name, description: description ?? undefined, targetDate: target_date}`; API `done` is a VCC extra not in the block milestone shape |
| `issues` | `ProjectPublic.issues[]`: `{id, key, title, status, priority, assignee: assignee_id, labels: labels[].id, dueDate: formatted due_date or null, milestone: milestone_id}` |
| `events` | `ProjectPublic.events[]`: `{id, type, actor: actor_id, priority, from, to, createdAt: formatted created_at}`; API event types are already `created`, `priority` and `status` |
| `comments` | `ProjectPublic.comments[]`: `{id, author: author_id, body, createdAt: formatted created_at}`; omit optional `attachments` because `ProjectCommentPublic` has none; ensure `author_id` is in `people` |
| `subscribed` | Not stored by the API yet |
| `createdBy` | `ProjectPublic.created_by_id`; ensure the creator is in `people` using `created_by_name` and default `kind: "person"` |
| `createdAt` | Display string formatted from `ProjectPublic.created_at` |

### VCC extras and absent fields

- `subscribed` is temporarily absent: `ProjectPublic` has no `subscribed` field,
  the backend does not store project subscriptions, and the block's subscription
  toggle is local UI state for now.
- VCC project fields absent from `project-01`: `key`, `owner_id`,
  `owner_name`, `owner_gender`, `owner_avatar_url`, `lead_name`, `lead_gender`,
  `lead_avatar_url`, `lead_kind`, `created_by_id`, `created_by_name`, `budget`,
  `budget_spent`, `member_count`, `task_count`, `done_task_count`, `progress` and
  `can`.
- VCC nested extras: milestone `done`; issue `assignee_name` and
  `assignee_kind`, `milestone_name`, and labels as `{id, name, color}` objects
  (the block stores label option values); event `actor_name` and
  `actor_avatar_url` (the block uses `actor_id`); comment `author_gender`,
  `author_avatar_url`, `edited_at` and `can`; member previews include
  `gender`/`avatar_url`.
- `priority` is never null in the API; use the `none` option for no priority.
  `dueDate` values may be display strings in the list and date strings in the
  detail, matching the block's existing data convention.
- Expenses and risks are not nested in `ProjectPublic`; they are separate
  project endpoints with the `ExpensePublic` and `RiskPublic` shapes.
- `progress`, `task_count` and `done_task_count` exclude Canceled tasks while
  `issues` includes Canceled tasks. The block's `projectProgress` and
  `milestoneProgress` filter out `status === "canceled"` from `issues`, so their
  computed totals and percentage match the API counts.

## Sample payloads

- [`samples/project-list.json`](samples/project-list.json): complete
  `ProjectsPublic` response with two projects (an `in-progress` project blocked by
  a `planned` project) and nested milestones, dependencies, issues, events,
  comments, members and permissions.
- [`samples/project-detail.json`](samples/project-detail.json): complete
  `ProjectPublic` response for the `in-progress` project with VCC key, owner,
  lead, members, budget, labels, dependencies, milestones, nested issues
  including a Canceled task, events, comments and `can`.
- [`samples/project-members.json`](samples/project-members.json): `MembersPublic`
  with the owner, a human member and an AI member.
- [`samples/project-expenses.json`](samples/project-expenses.json):
  `ExpensesPublic` whose amounts sum to the detail's `budget_spent`.
- [`samples/project-risks.json`](samples/project-risks.json): `RisksPublic`
  covering open, mitigated and closed risks across low, medium and high levels.

`bun run check:contract` validates every sample against the pinned OpenAPI
schemas, requires complete response shapes, compares option values with the
snapshot enums, checks the supporting sources, verifies the samples cover the
Project VCC extras and checks that the detail counts exclude Canceled tasks.
