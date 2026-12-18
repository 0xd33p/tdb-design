import type { OperationRequirement } from './types'

export const supportingOperations: OperationRequirement[] = [
  { operationId: 'activity-read_activity', method: 'GET', path: '/api/v1/tasks/{task_id}/activity' },
  {
    operationId: 'attachments-read_attachments',
    method: 'GET',
    path: '/api/v1/tasks/{task_id}/attachments',
  },
  {
    operationId: 'attachments-upload_attachment',
    method: 'POST',
    path: '/api/v1/tasks/{task_id}/attachments',
  },
  {
    operationId: 'attachments-create_upload_link',
    method: 'POST',
    path: '/api/v1/tasks/{task_id}/attachments/upload-link',
  },
  {
    operationId: 'attachments-upload_with_link',
    method: 'POST',
    path: '/api/v1/attachment-uploads/{token}',
  },
  {
    operationId: 'attachments-download_with_link',
    method: 'GET',
    path: '/api/v1/attachment-downloads/{token}',
  },
  {
    operationId: 'attachments-download_attachment',
    method: 'GET',
    path: '/api/v1/attachments/{id}/download',
  },
  {
    operationId: 'attachments-delete_attachment',
    method: 'DELETE',
    path: '/api/v1/attachments/{id}',
  },
  {
    operationId: 'attachments-read_attachment_limits',
    method: 'GET',
    path: '/api/v1/attachments/limits',
    responseSchema: 'AttachmentLimits',
  },
  { operationId: 'comments-read_comments', method: 'GET', path: '/api/v1/tasks/{task_id}/comments' },
  { operationId: 'comments-create_comment', method: 'POST', path: '/api/v1/tasks/{task_id}/comments' },
  { operationId: 'comments-update_comment', method: 'PUT', path: '/api/v1/comments/{id}' },
  { operationId: 'comments-delete_comment', method: 'DELETE', path: '/api/v1/comments/{id}' },
  {
    operationId: 'comments-read_mentionable',
    method: 'GET',
    path: '/api/v1/tasks/{task_id}/mentionable',
    responseSchema: 'MentionablesPublic',
  },
  {
    operationId: 'labels-read_labels',
    method: 'GET',
    path: '/api/v1/labels/',
    responseSchema: 'LabelsPublic',
  },
  {
    operationId: 'labels-create_label',
    method: 'POST',
    path: '/api/v1/labels/',
    responseSchema: 'LabelPublic',
  },
  {
    operationId: 'labels-update_label',
    method: 'PATCH',
    path: '/api/v1/labels/{label_id}',
    responseSchema: 'LabelPublic',
  },
  {
    operationId: 'labels-delete_label',
    method: 'DELETE',
    path: '/api/v1/labels/{label_id}',
    responseSchema: 'Message',
  },
]

export const supportingSchemas = [
  'ActivityPublic',
  'ActivityActor',
  'ChangeActivityItem',
  'CommentActivityItem',
  'AttachmentPublic',
  'AttachmentsPublic',
  'AttachmentLimits',
  'CommentCreate',
  'CommentUpdate',
  'CommentPublic',
  'CommentsPublic',
  'MentionablePublic',
  'MentionablesPublic',
  'LabelCreate',
  'LabelPublic',
  'LabelUpdate',
  'LabelsPublic',
  'LabelRef',
  'Message',
]

export const supportingSchemaProperties: Record<string, string[]> = {
  CommentPublic: [
    'id',
    'task_id',
    'author_id',
    'author_name',
    'body',
    'created_at',
    'attachments',
    'can',
  ],
  AttachmentPublic: [
    'id',
    'task_id',
    'comment_id',
    'filename',
    'size',
    'content_type',
    'uploader_id',
    'uploader_name',
    'created_at',
    'can',
  ],
}
