import { TodoItemResponse } from '@domain/base/post/post.response';
import z from 'zod';

import { ResourceData, SimpleResponse } from '@shared/common/common.response';
import { zodDto } from '@shared/zod/zod.util';

const zod = z.object({
  title: z.string(),
  details: z.string(),
  isDone: z.boolean(),
});

export class UpdateTodoItemDto extends zodDto(zod) {}

// ======== Response =========

class TodoItemResource extends ResourceData(TodoItemResponse) {}

export class UpdateTodoItemResponseData {
  todoItem: TodoItemResource;
}
export class UpdateTodoItemResponse extends SimpleResponse(
  UpdateTodoItemResponseData,
) {}
