import { uuidV7 } from '@shared/common/common.crypto';
import myDayjs from '@shared/common/common.dayjs';
import { valueOr } from '@shared/common/common.func';

import { todoItemFromPlain } from './post.mapper';
import type { TodoItemNewData, TodoItemPlain } from './post.type';

export function newTodoItem(data: TodoItemNewData) {
  return todoItemFromPlain({
    id: uuidV7(),
    createdAt: myDayjs().toDate(),
    updatedAt: myDayjs().toDate(),
    title: data.title,
    details: data.details || '',
    createdById: data.createdById,
    isDone: valueOr(data.isDone, false),
  });
}

export function newTodoItems(data: TodoItemNewData[]) {
  return data.map((d) => newTodoItem(d));
}

export function mockPost(data: Partial<TodoItemPlain>) {
  return todoItemFromPlain({
    id: valueOr(data.id, uuidV7()),
    createdAt: valueOr(data.createdAt, myDayjs().toDate()),
    updatedAt: valueOr(data.updatedAt, myDayjs().toDate()),
    title: valueOr(data.title, 'Sample title'),
    details: valueOr(data.details, 'Sample details'),
    createdById: valueOr(data.createdById, uuidV7()),
    isDone: true,
  });
}

export function mockPosts(amount: number, data: Partial<TodoItemPlain>) {
  return Array(amount)
    .fill(0)
    .map(() => mockPost(data));
}
