import { TodoItem } from '@domain/base/post/post.domain';
import { newTodoItem } from '@domain/base/post/post.factory';
import { todoItemToResponse } from '@domain/base/post/post.mapper';
import { TodoItemService } from '@domain/base/post/post.service';
import { Injectable } from '@nestjs/common';

import { UserClaims } from '@infra/middleware/jwt/jwt.common';

import { CommandInterface } from '@shared/common/common.type';
import { toHttpSuccess } from '@shared/http/http.mapper';

import { CreateTodoItemDto } from './create-todo-item.dto';

@Injectable()
export class CreateTodoItemCommand implements CommandInterface {
  constructor(private todoItemService: TodoItemService) {}

  async exec(claims: UserClaims, body: CreateTodoItemDto) {
    const item = newTodoItem({
      ...body,
      createdById: claims.id,
    });

    await this.save(item);

    return toHttpSuccess({
      data: {
        todoItem: todoItemToResponse(item),
      },
    });
  }

  async save(item: TodoItem): Promise<void> {
    await this.todoItemService.save(item);
  }
}
