# Task API Contract

This reference describes the VCC Inside Task API used to design against real
data in the `issues-01` block. It is pinned to
[`openapi.json`](openapi.json); see [`README.md`](README.md) for the source
commit and refresh steps.

- Option values, `issues-01` mapping and sample payloads:
  [`task-issues-01.md`](task-issues-01.md)
- Validation: `bun run check:contract`

## Conventions

- All paths below are under `/api/v1`.
- JSON responses are UTF-8. List responses share the shape
  `{count, page, size, pages, data}`; `page` defaults to 1, `size` to 25 (maximum
  100).
- IDs are UUID strings. Dates are `YYYY-MM-DD`; times are `HH:MM:SS`; timestamps
  are ISO date-times with a timezone.
- Tasks outside the caller's visibility scope return `404`; visible records the
  caller may not edit return `403`. `TaskPublic.can` carries `update` and
  `delete` booleans for the caller.

## Task endpoints

| Method | Path | Request | Response |
| --- | --- | --- | --- |
| `GET` | `/tasks/` | Query filters below | `TasksPublic` (`TaskPublic[]`) |
| `GET` | `/tasks/assignees` | `q`, `page`, `size` | `AssigneesPublic` (`AssigneePublic[]`) |
| `POST` | `/tasks/` | `TaskCreate` body | `TaskPublic` |
| `POST` | `/tasks/with-files` | Multipart: `payload` JSON string (`TaskCreate`), optional `files` | `TaskPublic` |
| `GET` | `/tasks/{id}` | Path `id` | `TaskPublic` |
| `PUT` | `/tasks/{id}` | `TaskUpdate` body | `TaskPublic` |
| `DELETE` | `/tasks/{id}` | Path `id` | `Message` `{message}` |
| `POST` | `/tasks/{id}/move` | `TaskMove` body | `TaskPublic` |
| `POST` | `/tasks/{id}/dependencies` | `TaskDependencyCreate` body | `TaskPublic` |
| `DELETE` | `/tasks/{id}/dependencies/{depends_on_id}` | Path IDs | `TaskPublic` |

### List filters (`GET /tasks/`)

| Query | Type | Meaning |
| --- | --- | --- |
| `q` | string, 100 max | Case-insensitive search over title and description; also matches a full key such as `VCC-12` |
| `key` | string | Exact task key, such as `VCC-12` |
| `status` | `TaskStatus` | Exact status filter |
| `priority` | `TaskPriority` | Exact priority filter |
| `assignee_id` | UUID | Tasks assigned to this account |
| `department_id` | UUID | Tasks in this department |
| `project_id` | UUID | Tasks in this project |
| `milestone_id` | UUID | Tasks linked to this project milestone |
| `mine` | boolean | Limit to the caller's tasks when `true` |
| `parent_id` | UUID | Subtasks of one task |
| `top_level` | boolean | Leave subtasks out when `true` |
| `label_id` | UUID | Tasks carrying this label |
| `date_from`, `date_to` | date | Keep tasks whose span (start date, or due date when no start date, to due date) intersects the range; `date_to` before `date_from` returns `422` |
| `page`, `size` | integer | Pagination |
| `sort` | string | Comma-separated fields; prefix `-` for descending. Allowed: `completed_at`, `created_at`, `due_date`, `position`, `priority`, `title`. Default: `-created_at`. Priority ranks urgent > high > medium > low > none |

### Request bodies

#### `TaskCreate` (`POST /tasks/`)

| Field | Required | Default | Notes |
| --- | --- | --- | --- |
| `title` | yes | | String, 1 to 255 characters |
| `description` | no | null | Markdown, at most 2000 characters |
| `expected_result` | no | null | Markdown, at most 4000 characters; VCC addition |
| `status` | no | `todo` | `TaskStatus` |
| `priority` | no | `medium` | `TaskPriority` |
| `start_date` | yes | | Date; work starts |
| `start_time` | no | `09:00:00` | Time of day |
| `due_date` | yes | | Date; must not be before `start_date` |
| `due_time` | no | `17:00:00` | Must not be before `start_time` on the same day |
| `assignee_id` | no | null | UUID of an assignable account |
| `department_id` | no | null | UUID; empty with no project makes a personal task |
| `project_id` | no | null | UUID of a visible project |
| `milestone_id` | no | null | UUID of a milestone in the same project |
| `parent_id` | no | null | UUID of a root task the caller may update; subtasks are one level deep |
| `label_ids` | no | `[]` | UUID array, at most 20 |

#### `TaskUpdate` (`PUT /tasks/{id}`)

All fields from `TaskCreate` are optional. Omitted fields are unchanged. Date and
time fields cannot be cleared with `null` (`422`). Changing or clearing the
project clears the milestone link. `label_ids` replaces the task's label set.
An AI account cannot set a task to `done`; only a person completes work.

#### `TaskMove` (`POST /tasks/{id}/move`)

- `status` (required): target `TaskStatus` column.
- `before_id` (optional UUID): place the task directly before this task in the
  target column; omit to place it last. A task outside the target column returns
  `422`.

#### `TaskDependencyCreate` (`POST /tasks/{id}/dependencies`)

- `depends_on_id` (required UUID): finish-to-start prerequisite.
- Unknown prerequisite returns `404`; a task cannot depend on itself, its parent
  or its subtask (`422`); a cycle returns `409`.
- A task waiting on an unfinished prerequisite becomes `blocked` automatically
  and returns to `todo` when it stops waiting. Task responses expose `is_blocked`.

#### `POST /tasks/with-files`

Multipart form with `payload` (the JSON `TaskCreate` body as a string) and
optional `files`. The task, attachments and any queued AI run commit in one
transaction. A blocked file type returns `415`; an oversized file returns `413`.

### `TaskPublic` response fields

| Fields | Type | Notes |
| --- | --- | --- |
| `title`, `description`, `expected_result` | string / string \| null | Markdown content |
| `id` | UUID | Task ID |
| `key` | string | Project key plus number, such as `VCC-142`; personal tasks use `TASK-n` |
| `number` | integer | Increasing task number in its project |
| `status` | `TaskStatus` | See option values |
| `priority` | `TaskPriority` | Never null; `none` means no priority |
| `position` | number | Board ordering within a status column |
| `start_date`, `due_date` | date | Required span |
| `start_time`, `due_time` | time | Date span time of day |
| `creator_id`, `creator_name`, `creator_gender`, `creator_avatar_url` | UUID / string / nullable | Creator snapshot |
| `assignee_id`, `assignee_name`, `assignee_gender`, `assignee_avatar_url` | UUID / string / nullable | Assignee snapshot; null when unassigned |
| `assignee_kind` | `PersonKind` or null | `person` or `bot` |
| `department_id`, `department_name` | UUID / string / nullable | Null for personal tasks |
| `project_id`, `project_key`, `project_name` | UUID / string / nullable | Null outside a project |
| `milestone_id`, `milestone_name` | UUID / string / nullable | Milestone in the task's project |
| `parent_id` | UUID or null | Parent task for a subtask |
| `labels` | `LabelRef[]` | Each `{id, name, color}`; writes accept at most 20 `label_ids` |
| `depends_on_ids` | UUID[] | Prerequisites the task waits on |
| `blocking_ids` | UUID[] | Tasks waiting on this task |
| `is_blocked` | boolean | True while waiting on an unfinished prerequisite |
| `subtask_count`, `subtask_done_count` | integer | Progress counts; canceled subtasks are excluded |
| `sub_issues` | `SubIssuePublic[]` | Visible subtasks: `{id, key, title, status, assignee_id, assignee_name, assignee_kind}` |
| `created_at`, `completed_at`, `updated_at` | date-time or null | `completed_at` is set on `done` and cleared when reopened or canceled |
| `can` | `RecordCan` | `{update, delete}` booleans |

`AssigneePublic` from `GET /tasks/assignees` is `{id, name, gender,
avatar_url, kind}` where `kind` uses `UserKind` values `human` or `ai`.

## Supporting endpoints

| Method | Path | Request | Response |
| --- | --- | --- | --- |
| `GET` | `/tasks/{task_id}/comments` | `page`, `size` | `CommentsPublic`; oldest first |
| `POST` | `/tasks/{task_id}/comments` | `CommentCreate` `{body}` | `CommentPublic` |
| `PUT` | `/comments/{id}` | `CommentUpdate` `{body}` | `CommentPublic` |
| `DELETE` | `/comments/{id}` | Path `id` | `Message` |
| `GET` | `/tasks/{task_id}/mentionable` | `q`, `page`, `size` | `MentionablesPublic` (`{id, name, gender, avatar_url, kind}`) |
| `GET` | `/tasks/{task_id}/activity` | `type` (`all`, `comments`, `changes`; default `all`), `order` (`asc`, `desc`; default `asc`), `page`, `size` | `ActivityPublic` |
| `GET` | `/tasks/{task_id}/attachments` | `page`, `size` | `AttachmentsPublic`; newest first |
| `POST` | `/tasks/{task_id}/attachments` | Multipart `file`, optional `comment_id` | `AttachmentPublic` |
| `POST` | `/tasks/{task_id}/attachments/upload-link` | Path `task_id` | `UploadLink` `{url, expires_at}`; valid 15 minutes |
| `POST` | `/attachment-uploads/{token}` | Multipart `file` | `AttachmentPublic`; no sign-in needed |
| `GET` | `/attachments/limits` | | `AttachmentLimits` `{max_upload_mb, blocked_extensions}` |
| `GET` | `/attachments/{id}/download` | Path `id` | `DownloadLink` `{url, filename, content_type, size}` |
| `GET` | `/attachment-downloads/{token}` | Path token | File stream; short-lived link, no sign-in needed |
| `DELETE` | `/attachments/{id}` | Path `id` | `Message` |
| `GET` | `/labels/` | `q`, `page`, `size`, `sort` (`created_at`, `name`; default `name`) | `LabelsPublic` (`LabelPublic[]`) |
| `POST` | `/labels/` | `LabelCreate` `{name, color, description}` | `LabelPublic` |
| `PATCH` | `/labels/{label_id}` | `LabelUpdate` `{name, color, description}` | `LabelPublic` |
| `DELETE` | `/labels/{label_id}` | Path `label_id` | `Message` |
| `GET` | `/projects/` | `q`, `status`, `page`, `size`, `sort` | `ProjectsPublic` (`ProjectPublic[]`) |
| `GET` | `/projects/{id}` | Path `id` | `ProjectPublic` |
| `GET` | `/projects/{id}/milestones` | `page`, `size` | `MilestonesPublic` (`MilestonePublic[]`) |

### Comments

`CommentCreate` / `CommentUpdate`: `body` is required markdown, 1 to 5000
characters and not blank. Mentions use `@[Name](user:<id>)`; only people involved
in the task count and the server normalises mentions.

`CommentPublic` fields: `id`, `task_id`, `author_id`, `author_name`,
`author_gender`, `author_avatar_url`, `body`, `created_at`, `edited_at`,
`attachments` (`AttachmentPublic[]`), `mention_ids` (UUID[]), `can`
(`{update, delete}`). Attachments on comments are owned by their uploader.

### Activity

`ActivityPublic.data` items are discriminated by `kind`:

- Comment item: `{id, created_at, kind: "comment", comment: CommentPublic}`.
- Change item: `{id, created_at, kind, actor: ActivityActor, data}`;
  `ActivityActor` is `{id, name, gender, avatar_url, system}`.

Change kinds: `created`, `status_changed`, `priority_changed`,
`title_changed`, `description_changed`, `expected_result_changed`,
`dates_changed`, `assignee_changed`, `labels_changed`, `project_changed`,
`department_changed`, `parent_changed`, `dependency_added`,
`dependency_removed`, `subtask_added`, `subtask_removed`, `attachment_added`,
`attachment_deleted`, `comment_deleted`.

`data` carries `from`/`to` values for status, priority, title, description,
expected result, dates (`{start_date?: {from, to}, due_date?: {from, to}}`),
assignee, project, department and parent changes; `labels_changed` carries
`{added: [{id, name}], removed: [{id, name}]}`; dependency and subtask events
carry task snapshots `{id, key, title}`; attachment events carry
`{attachment: {id, filename}}`; `created` has `{}`. Activity is append-only and
written in the same transaction as the action; a deleted comment leaves a
`comment_deleted` event without its text.

### Attachments

`AttachmentPublic` fields: `id`, `task_id`, `comment_id`, `task_key`,
`task_title`, `filename`, `size`, `content_type`, `uploader_id`,
`uploader_name`, `created_at`, `can` (`{update, delete}`). Identical file
content is stored once; executable extensions are refused and size is capped by
`max_upload_mb`. Storage keys and bucket URLs stay on the server; downloads use a
short-lived backend link.
