import { TodoItemResponse } from '@domain/base/post/post.response';
import { ApiProperty } from '@nestjs/swagger';
import z from 'zod';

import { PagedResponse, ResourceData } from '@shared/common/common.response';
import { zodDto } from '@shared/zod/zod.util';

const zod = z.object({});

export class GetTodoItemsDto extends zodDto(zod) {}

// Response

class GetUserTodoItemResource extends ResourceData(TodoItemResponse) {}

export class GetUserData {
  @ApiProperty({ type: () => GetUserTodoItemResource, isArray: true })
  todoItems: GetUserTodoItemResource[];
}
export class GetTodoItemsResponse extends PagedResponse(GetUserData) {}
