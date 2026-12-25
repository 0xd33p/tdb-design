# Task Options and `issues-01` Mapping

Option values, the `issues-01` shape mapping and sample payloads for the VCC
Task API. See [`task-api.md`](task-api.md) for endpoints and request/response
fields, and [`README.md`](README.md) for the pinned snapshot source and refresh
steps.

- Option values: [`options/task.json`](options/task.json)
- Sample payloads: [`samples/task-list.json`](samples/task-list.json),
  [`samples/task-detail.json`](samples/task-detail.json),
  [`samples/task-comments.json`](samples/task-comments.json),
  [`samples/task-activity.json`](samples/task-activity.json),
  [`samples/task-attachments.json`](samples/task-attachments.json)
- Validation: `bun run check:contract`

## Option values

The checked option file [`options/task.json`](options/task.json) lists values
used by the `issues-01` block. `bun run check:contract` compares them with the
OpenAPI enums and verifies the label, project and milestone sources.

### Task statuses (`TaskStatus`)

| Value | Label | Notes |
| --- | --- | --- |
| `backlog` | Backlog | Not planned yet; AI runs are not queued |
| `todo` | Todo | Ready to start |
| `in-progress` | In Progress | Being worked on |
| `blocked` | Blocked | VCC addition; VCC also moves tasks here automatically while waiting on an unfinished dependency |
| `review` | In Review | VCC addition; result waiting for acceptance; AI submissions move here |
| `done` | Done | Closed; sets `completed_at`; only a person marks done |
| `canceled` | Canceled | Closed; excluded from progress denominators; does not set `completed_at`; can reopen to `todo` |

### Priorities (`TaskPriority`)

Values: `none` (No priority), `urgent` (Urgent), `high` (High), `medium`
(Medium), `low` (Low). Default is `medium`. List sorting ranks urgent > high >
medium > low > none.

### Assignee kinds (`PersonKind`)

Values: `person` (Person) and `bot` (Bot). `TaskPublic.assignee_kind` and
`SubIssuePublic.assignee_kind` use these values. `GET /tasks/assignees` returns
`AssigneePublic.kind` using `UserKind` (`human` or `ai`); map `human` to
`person` and `ai` to `bot` when building `people` options.

### Label colors

Values: `danger`, `orange`, `warning`, `success`, `info`, `purple`, `neutral`;
default on create is `neutral`. `LabelRef.color` and `LabelPublic.color` carry
the same string.

### Sources for options

- **Labels**: `GET /labels/` returns `LabelsPublic` of `LabelPublic`
  `{id, name, color, description, creator_id, created_at, task_count, can}`. Use
  `value = id`, `label = name`. A task embeds `TaskPublic.labels` as
  `LabelRef[]` (`{id, name, color}`).
- **Projects**: `GET /projects/` returns `ProjectsPublic` of `ProjectPublic`. Use
  `value = id`, `label = name`. A task links through `project_id`, `project_key`
  and `project_name`.
- **Milestones**: `GET /projects/{id}/milestones` returns `MilestonesPublic` of
  `MilestonePublic` `{id, name, description, target_date, done}`; the same fields
  appear as `ProjectMilestonePublic` items in `ProjectPublic.milestones`. Use
  `value = id`, `label = name`. A task links through `milestone_id` and
  `milestone_name`; a task may only link a milestone of its own project, and
  changing or clearing the project clears the link.
- **People**: `GET /tasks/assignees` lists assignable accounts as `AssigneePublic`
  `{id, name, gender, avatar_url, kind}`. Use `id` as the option ID, `name` as
  the label, `avatar_url` as `avatarUrl`, and map `kind` as above. Include task
  and sub-issue assignees (`assignee_*` fields), task creators, comment authors
  and activity actors referenced by the view in the same `people` list when they
  are not returned by `/tasks/assignees`.

## Mapping to the `issues-01` shape

`issues-01` (`registry/blocks/issues-01/schema.ts`) is a design-block shape, not
the API shape. Map it as follows.

### List options

| Block field | API source |
| --- | --- |
| `statuses` | `options/task.json` `statuses` (all seven values, including `blocked` and `review`) |
| `priorities` | `options/task.json` `priorities` |
| `projects` | `GET /projects/`: `value = ProjectPublic.id`, `label = ProjectPublic.name` |
| `milestones` | `GET /projects/{id}/milestones`: `value = MilestonePublic.id`, `label = MilestonePublic.name` |
| `labelOptions` | `GET /labels/`: `value = LabelPublic.id`, `label = LabelPublic.name`; omit `group` because the API has no label groups. VCC has seven label colors while the block's `IssueOption.color` accepts `accent`, `danger` or `muted`: map `danger` to `danger`, `neutral` to `muted`, and other colors to `accent` or omit `color` |
| `people` | `GET /tasks/assignees` plus task/comment/activity people: `id`, `name`, `avatarUrl = avatar_url`, `kind = person` or `bot` |

### `IssueListItem` from `TaskPublic`

| Block field | API source |
| --- | --- |
| `id` | `TaskPublic.id` |
| `key` | `TaskPublic.key` |
| `title` | `TaskPublic.title` |
| `status` | `TaskPublic.status` |
| `priority` | `TaskPublic.priority` (never null; `none` represents no priority) |
| `assignee` | `TaskPublic.assignee_id` or null; matches `people[].id` |
| `labels` | `TaskPublic.labels[].id`; matches `labelOptions[].value` |
| `dueDate` | Display string formatted from `TaskPublic.due_date` for the list; the detail uses the date string parsed by the block |
| `detail` | Populate from `TaskPublic` and the supporting endpoints when opening detail |

### `detail` from a Task and supporting endpoints

| Block field | API source |
| --- | --- |
| `description` | `TaskPublic.description ?? ""` |
| `project` | `TaskPublic.project_id ?? ""`; matches `projects[].value` |
| `milestone` | `TaskPublic.milestone_id` or null; matches `milestones[].value` |
| `dueDate` | `TaskPublic.due_date` parsed by the block (the API also has `start_date`, `start_time` and `due_time`) |
| `subIssues` | `TaskPublic.sub_issues`: `{id: numeric suffix of key, title, status, assignee: assignee_id}`. `SubIssuePublic` has no `description`, `priority`, `project`, `labels` or `dueDate`; fetch a subtask detail for those optional block fields |
| `comments` | `GET /tasks/{task_id}/comments`: `{id, author: author_id, body, createdAt: created_at formatted, attachments: attachments[].filename}` or attachment objects `{id, filename, size, src, contentType}` when rendering thumbnails. Ensure `author_id` exists in `people`; comment authors default to `person` because `CommentPublic` has no kind |
| `events` | Derive from `GET /tasks/{task_id}/activity` change items: `created` → type `created`; `priority_changed` → type `priority` with `priority = data.to`; `status_changed` → type `status` with `from = data.from`, `to = data.to`; `attachment_added` → type `attachment` with `attachment = data.attachment` plus `src` and `size` resolved by the host. Set `actor = actor.id` and `createdAt = created_at`. Other change kinds are VCC extras outside the block's event union |
| `createdBy` | `TaskPublic.creator_id`; ensure the creator is in `people` using `creator_name`, `creator_avatar_url` and `kind: "person"` |
| `createdAt` | Display string formatted from `TaskPublic.created_at` |
| `attachments` | `GET /tasks/{task_id}/attachments` returns `AttachmentPublic` metadata. The block's `attachments` prop is a local `File[]` picker state; use `filename` for display and `GET /attachments/{id}/download` for content. Pass `onOpenAttachment(id)` to `Issues01` (or `IssueDetail`) to make image attachment activity filenames and comment image thumbnails openable; omit it to keep the plain text activity UI |
| `subscribed` | Not stored by the API yet |

### VCC extras and absent fields

- `subscribed` is temporarily absent: `TaskPublic` has no `subscribed` field,
  the backend does not store task subscriptions, and the block's subscribe
  toggle is local UI state for now.
- VCC status extras beyond the shared set: `blocked` and `review`.
- VCC task fields absent from `issues-01`: `expected_result`, `start_date`,
  `start_time`, `due_time`, `department_id`, `department_name`, `is_blocked`,
  `depends_on_ids`, `blocking_ids`, `subtask_count`, `subtask_done_count`,
  `position`, `number`, `parent_id`, `project_key`, `project_name`,
  `milestone_name`, `can`, `created_at`, `updated_at`, `completed_at`,
  `assignee_kind`, `assignee_name`, `assignee_gender`, `assignee_avatar_url`
  and `creator_*`.
- API arrays that differ from the block's simplified shapes: `labels` is an
  array of `{id, name, color}` objects (the block stores label option values),
  `sub_issues` is `SubIssuePublic[]` with UUID `id` and string `key` (the block
  expects a numeric `id`), and people are referenced by UUID; the block resolves
  names from its `people` options.

## Sample payloads

- [`samples/task-list.json`](samples/task-list.json): complete `TasksPublic`
  response with a `blocked` task assigned to a `bot` and a `review` task assigned
  to a `person`, including sub-issues, labels, dependencies, project, milestone,
  department, expected result and times.
- [`samples/task-detail.json`](samples/task-detail.json): complete `TaskPublic`
  response for the blocked bot task, including `expected_result`, sub-issues,
  labels, dependencies, project, milestone, department, times and `can`.
- [`samples/task-comments.json`](samples/task-comments.json): `CommentsPublic`
  with an attachment, an edited comment and mentions.
- [`samples/task-activity.json`](samples/task-activity.json): `ActivityPublic`
  with created, priority, attachment, comment, status and label change items.
- [`samples/task-attachments.json`](samples/task-attachments.json):
  `AttachmentsPublic` covering a task attachment and a comment attachment.

`bun run check:contract` validates every sample against the pinned OpenAPI
schemas, requires complete response shapes, compares option values with the
snapshot enums, checks the supporting sources and verifies the samples cover the
Task VCC extras.
