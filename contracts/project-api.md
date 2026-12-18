# Project API Contract

This reference describes the VCC Inside Project API used to design against real
data in the `project-01` block. It is pinned to
[`openapi.json`](openapi.json); see [`README.md`](README.md) for the source
commit and refresh steps.

- Option values, `project-01` mapping and sample payloads:
  [`project-issues-01.md`](project-issues-01.md)
- Validation: `bun run check:contract`

## Conventions

- All paths below are under `/api/v1`.
- JSON responses are UTF-8. List responses share the shape
  `{count, page, size, pages, data}`; `page` defaults to 1, `size` to 25 (maximum
  100).
- IDs are UUID strings. Dates are `YYYY-MM-DD`; timestamps are ISO date-times
  with a timezone.
- Projects outside the caller's visibility scope return `404`; visible records
  the caller may not edit return `403`. `ProjectPublic.can` carries `update` and
  `delete` booleans for the caller.
- Creating a project requires `projects:create`; updating, deleting, managing
  members and writing milestones, dependencies, expenses and risks require
  `projects:update` or `projects:delete` as appropriate. Commenting requires only
  visibility of the project.

## Project endpoints

| Method | Path | Request | Response |
| --- | --- | --- | --- |
| `GET` | `/projects/` | Query filters below | `ProjectsPublic` (`ProjectPublic[]`) |
| `POST` | `/projects/` | `ProjectCreate` body | `ProjectPublic` |
| `GET` | `/projects/{id}` | Path `id` | `ProjectPublic` |
| `PUT` | `/projects/{id}` | `ProjectUpdate` body | `ProjectPublic` |
| `DELETE` | `/projects/{id}` | Path `id` | `Message` `{message}` |
| `GET` | `/projects/{id}/members` | Query filters below | `MembersPublic` |
| `POST` | `/projects/{id}/members` | `MemberAdd` body + query filters | `MembersPublic` |
| `DELETE` | `/projects/{id}/members/{user_id}` | Query filters | `MembersPublic` |
| `POST` | `/projects/{id}/dependencies` | `ProjectDependencyCreate` body | `ProjectPublic` |
| `DELETE` | `/projects/{id}/dependencies/{other_id}` | Path IDs | `ProjectPublic` |
| `GET` | `/projects/{id}/events` | `page`, `size` | `ProjectEventsPublic` |
| `GET` | `/projects/{id}/comments` | `page`, `size` | `ProjectCommentsPublic` |
| `POST` | `/projects/{id}/comments` | `ProjectCommentCreate` body | `ProjectCommentPublic` |
| `PUT` | `/projects/{project_id}/comments/{comment_id}` | `ProjectCommentUpdate` body | `ProjectCommentPublic` |
| `DELETE` | `/projects/{project_id}/comments/{comment_id}` | Path IDs | `Message` |
| `GET` | `/projects/{id}/milestones` | `page`, `size` | `MilestonesPublic` |
| `POST` | `/projects/{id}/milestones` | `MilestoneCreate` body | `MilestonePublic` |
| `PUT` | `/projects/{id}/milestones/{milestone_id}` | `MilestoneUpdate` body | `MilestonePublic` |
| `DELETE` | `/projects/{id}/milestones/{milestone_id}` | Path IDs | `Message` |
| `GET` | `/projects/{id}/expenses` | `page`, `size` | `ExpensesPublic` |
| `POST` | `/projects/{id}/expenses` | `ExpenseCreate` body | `ExpensePublic` |
| `PUT` | `/projects/{id}/expenses/{expense_id}` | `ExpenseUpdate` body | `ExpensePublic` |
| `DELETE` | `/projects/{id}/expenses/{expense_id}` | Path IDs | `Message` |
| `GET` | `/projects/{id}/risks` | `page`, `size` | `RisksPublic` |
| `POST` | `/projects/{id}/risks` | `RiskCreate` body | `RiskPublic` |
| `PUT` | `/projects/{id}/risks/{risk_id}` | `RiskUpdate` body | `RiskPublic` |
| `DELETE` | `/projects/{id}/risks/{risk_id}` | Path IDs | `Message` |
| `GET` | `/projects/{id}/activity` | `page`, `size` | `ProjectActivityPublic` |

### List filters (`GET /projects/`)

| Query | Type | Meaning |
| --- | --- | --- |
| `q` | string, 100 max | Case-insensitive search over project name and description |
| `status` | `ProjectStatus` | Exact status filter |
| `page`, `size` | integer | Pagination |
| `sort` | string | Comma-separated fields; prefix `-` for descending. Allowed: `created_at`, `name`. Default: `name` |

### Member query filters (`GET/POST/DELETE` members)

- `q` (string, 100 max): case-insensitive search over member name and email.
- `role` (`MemberRole`): `owner` or `member`.
- `kind` (`UserKind`): `human` or `ai`.
- `sort`: allowed `joined_at`, `name`; default `name`.
- `page`, `size`: pagination. `POST` and `DELETE` return a filtered
  `MembersPublic` page after the change.

### Dependency behavior

`ProjectDependencyCreate` is `{type, project_id}`. With `type = blocked-by`, the
project in the path waits on `project_id`; with `type = blocking`, `project_id`
waits on the path project. Adding a self-dependency returns `422`, a cycle
returns `409`, and an unknown or invisible project returns `404`; adding an
existing relation is a no-op. `ProjectPublic.dependencies` exposes both
directions (`blocked-by` and `blocking`) sorted by type and project ID. Deleting
`/dependencies/{other_id}` removes the relation between the two projects in
either direction; a missing relation returns `404`.

## Request bodies

### `ProjectCreate` (`POST /projects/`)

| Field | Required | Default | Notes |
| --- | --- | --- | --- |
| `name` | yes | | String, 1 to 70 characters |
| `summary` | no | null | At most 500 characters |
| `description` | no | null | Markdown, at most 2000 characters |
| `priority` | no | `medium` | `ProjectPriority` |
| `health` | no | `on-track` | `ProjectHealth` |
| `start_date`, `target_date` | no | null | Dates; `target_date` cannot be before `start_date` (`422`) |
| `budget` | no | null | Integer, 0 or greater |
| `key` | no | suggested | 2 to 5 capital letters, unique and fixed once set; suggested from the name when omitted; reserved keys are refused (`409`) |
| `status` | no | `in-progress` | `ProjectStatus` |
| `label_ids` | no | `[]` | UUID array |

The creator becomes the owner and first member, and a `created` event is
recorded. `POST /projects/{id}/members` accepts `MemberAdd` `{user_ids: UUID[]}`;
existing members are skipped and an unknown account returns `404`.

### `ProjectUpdate` (`PUT /projects/{id}`)

All `ProjectCreate` fields except `key` are optional; omitted fields are
unchanged. `label_ids` replaces the project's label set when a list is provided.
`status` and `priority` changes record events. `target_date` before `start_date`
returns `422`. The service ignores `null` for `name`, `status`, `priority` and
`health`, leaving those values unchanged; the OpenAPI schema marks them nullable
as an update-shape convention.

### Milestones, comments, expenses and risks

| Schema | Fields |
| --- | --- |
| `MilestoneCreate` | `name` (required, 1 to 100); `description` (optional, nullable, 500 max); `target_date` (optional, nullable date); `done` (optional boolean, default `false`) |
| `MilestoneUpdate` | Same fields all optional; the service ignores `null` for `name` and `done`, while `description` and `target_date` can be cleared |
| `ProjectCommentCreate` / `ProjectCommentUpdate` | `body` required markdown, 1 to 5000 characters, not blank |
| `ExpenseCreate` | `title` (required, 1 to 150); `amount` (required integer, at least 1); `spent_on` (required date) |
| `ExpenseUpdate` | Same fields all optional; the service ignores `null` for `title`, `amount` and `spent_on` |
| `RiskCreate` | `title` (required, 1 to 150); `level` (optional `RiskLevel`, default `medium`); `status` (optional `RiskStatus`, default `open`); `mitigation` (optional, nullable, 500 max) |
| `RiskUpdate` | Same fields all optional; the service ignores `null` for `title`, `level` and `status`, while `mitigation` can be cleared |

## Response fields

### `ProjectPublic`

| Fields | Type | Notes |
| --- | --- | --- |
| `name`, `summary`, `description` | string / nullable | Project content; summary and description are nullable |
| `id`, `key` | UUID, string | Project identity; `key` prefixes task numbers as in `VCC-142` |
| `status`, `priority`, `health` | enums | See option values |
| `start_date`, `target_date` | date or null | Target cannot precede start |
| `budget`, `budget_spent` | integer or null, integer | Optional budget and the sum of all project expenses |
| `owner_id`, `owner_name`, `owner_gender`, `owner_avatar_url` | UUID / string / nullable | Owner snapshot; owner is also the first member |
| `lead_id`, `lead_name`, `lead_gender`, `lead_avatar_url`, `lead_kind` | UUID / string / nullable | Lead snapshot; `lead_kind` uses `PersonKind` (`person` or `bot`) |
| `created_by_id`, `created_by_name` | UUID / string / nullable | Creator snapshot |
| `labels` | `LabelRef[]` | Each `{id, name, color}` |
| `dependencies` | `ProjectDependencyPublic[]` | Each `{type: blocked-by \| blocking, project_id}` |
| `milestones` | `ProjectMilestonePublic[]` | `{id, name, description, target_date, done}`; target date ascending, nulls last |
| `issues` | `ProjectIssuePublic[]` | All visible project tasks, ordered by task number, including Canceled tasks |
| `events` | `ProjectEventPublic[]` | Project's own created, priority and status events, oldest first |
| `comments` | `ProjectCommentPublic[]` | Project comments, oldest first |
| `member_count` | integer | Total members |
| `task_count` | integer | Visible project issues excluding Canceled tasks |
| `done_task_count` | integer | Visible Done project issues excluding Canceled tasks |
| `progress` | integer | Rounded percent `done_task_count / task_count * 100`, or `0` when no active tasks |
| `members` | `MemberPreview[]` | First 5 members sorted by name: `{user_id, name, gender, avatar_url}` |
| `created_at` | date-time or null | Creation timestamp |
| `can` | `RecordCan` | `{update, delete}` booleans for the caller |

`task_count`, `done_task_count` and `progress` exclude Canceled tasks, while
`issues` includes Canceled tasks. The list and detail responses use the same
shape.

### Nested response shapes

- `ProjectIssuePublic`: `id`, `key`, `title`, `status` (`TaskStatus`), `priority`
  (`TaskPriority`), `assignee_id`, `assignee_name`, `assignee_kind`
  (`PersonKind` or null), `labels` (`LabelRef[]`), `due_date`, `milestone_id`,
  `milestone_name`.
- `ProjectMilestonePublic`: `id`, `name`, `description`, `target_date`, `done`.
- `ProjectDependencyPublic`: `type` (`ProjectDependencyType`), `project_id`.
- `ProjectEventPublic`: `id`, `type` (`created`, `priority`, `status`),
  `actor_id`, `actor_name`, `actor_avatar_url`, `priority` (for priority events),
  `from` and `to` (`ProjectStatus`, for status events), `created_at`.
- `ProjectCommentPublic`: `id`, `project_id`, `author_id`, `author_name`,
  `author_gender`, `author_avatar_url`, `body`, `created_at`, `edited_at`, `can`
  (`{update, delete}`). Editing sets `edited_at`; only the author edits, while
  the author or a project editor deletes. Project comments have no attachments
  field.

### Member, milestone, expense, risk and activity shapes

- `MemberPublic`: `user_id`, `name`, `email`, `title`, `status`, `gender`,
  `avatar_url`, `is_owner`, `kind` (`UserKind`: `human` or `ai`), `joined_at`,
  `can` (`{remove}`). Existing members are skipped; the owner cannot be removed
  (`409`) and always has `can.remove = false`.
- `MilestonePublic`: same fields as `ProjectMilestonePublic`; milestones list
  earliest `target_date` first, nulls last. Deleting a milestone keeps linked
  tasks without the link.
- `ExpensePublic`: `id`, `title`, `amount`, `spent_on`; expenses list newest
  `spent_on` first.
- `RiskPublic`: `id`, `title`, `level` (`RiskLevel`), `status` (`RiskStatus`),
  `mitigation`; risks list newest `created_at` first.
- `ProjectActivityItem`: `id`, `created_at`, `kind`, `data`, `task_id`,
  `task_key`, `task_title`, `actor_name`, `actor_gender`, `actor_avatar_url`;
  activity lists recent task changes across the project's visible tasks, newest
  first. It is separate from the project's own `events` and `comments`.
