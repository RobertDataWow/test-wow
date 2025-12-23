import { TodoItems } from '@infra/db/db';
import type { DBModel } from '@infra/db/db.common';

import type {
  Plain,
  Serialized,
  WithPgState,
} from '@shared/common/common.type';

import type { TodoItem } from './post.domain';

export type TodoItemPg = DBModel<TodoItems>;
export type TodoItemPlain = Plain<TodoItem>;
export type TodoItemJson = Serialized<TodoItemPlain>;
export type TodoItemJsonState = WithPgState<TodoItemJson, TodoItemPg>;

export type TodoItemNewData = {
  title: string;
  createdById: string;
  details: string;
  isDone?: boolean;
};
export type TodoItemUpdateData = {
  title?: string;
  details?: string;
  isDone?: boolean;
};
