import {
  toDate,
  toISO,
  toResponseDate,
} from '@shared/common/common.transformer';

import { TodoItem } from './post.domain';
import type { TodoItemResponse } from './post.response';
import type {
  TodoItemJson,
  TodoItemJsonState,
  TodoItemPg,
  TodoItemPlain,
} from './post.type';

export function todoItemFromPg(pg: TodoItemPg): TodoItem {
  const plain: TodoItemPlain = {
    id: pg.id,
    createdAt: toDate(pg.created_at),
    updatedAt: toDate(pg.updated_at),
    title: pg.title,
    details: pg.details,
    createdById: pg.created_by_id,
    isDone: pg.is_done,
  };

  return new TodoItem(plain);
}

export function todoItemFromPgWithState(pg: TodoItemPg): TodoItem {
  return todoItemFromPg(pg).setPgState(todoItemToPg);
}

export function todoItemFromPlain(plainData: TodoItemPlain): TodoItem {
  const plain: TodoItemPlain = {
    id: plainData.id,
    createdAt: plainData.createdAt,
    updatedAt: plainData.updatedAt,
    title: plainData.title,
    details: plainData.details,
    createdById: plainData.createdById,
    isDone: plainData.isDone,
  };

  return new TodoItem(plain);
}

export function todoItemFromJson(json: TodoItemJson): TodoItem {
  const plain: TodoItemPlain = {
    id: json.id,
    createdAt: toDate(json.createdAt),
    updatedAt: toDate(json.updatedAt),
    title: json.title,
    details: json.details,
    createdById: json.createdById,
    isDone: json.isDone,
  };

  return new TodoItem(plain);
}

export function todoItemToPg(post: TodoItem): TodoItemPg {
  return {
    id: post.id,
    created_at: post.createdAt.toISOString(),
    updated_at: post.updatedAt.toISOString(),
    title: post.title,
    details: post.details,
    created_by_id: post.createdById,
    is_done: post.isDone,
  };
}

export function todoItemToPlain(post: TodoItem): TodoItemPlain {
  return {
    id: post.id,
    createdAt: post.createdAt,
    updatedAt: post.updatedAt,
    title: post.title,
    details: post.details,
    createdById: post.createdById,
    isDone: post.isDone,
  };
}

export function todoItemToResponse(post: TodoItem): TodoItemResponse {
  return {
    id: post.id,
    createdAt: toResponseDate(post.createdAt),
    updatedAt: toResponseDate(post.updatedAt),
    title: post.title,
    details: post.details,
    isDone: post.isDone,
  };
}

export function todoItemPgToResponse(post: TodoItemPg): TodoItemResponse {
  return {
    id: post.id,
    createdAt: toResponseDate(post.created_at),
    updatedAt: toResponseDate(post.updated_at),
    title: post.title,
    details: post.details,
    isDone: post.is_done,
  };
}

export function todoItemToJson(post: TodoItem): TodoItemJson {
  return {
    id: post.id,
    createdAt: toISO(post.createdAt),
    updatedAt: toISO(post.updatedAt),
    title: post.title,
    details: post.details,
    createdById: post.createdById,
    isDone: post.isDone,
  };
}

export function postToJsonWithState(post: TodoItem): TodoItemJsonState {
  return {
    state: post.pgState,
    data: todoItemToJson(post),
  };
}
