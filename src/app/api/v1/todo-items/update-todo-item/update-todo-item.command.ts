import { TodoItem } from '@domain/base/post/post.domain';
import { todoItemToResponse } from '@domain/base/post/post.mapper';
import { TodoItemService } from '@domain/base/post/post.service';
import { Injectable } from '@nestjs/common';

import { MainDb } from '@infra/db/db.main';

import { CommandInterface } from '@shared/common/common.type';
import { ApiException } from '@shared/http/http.exception';
import { toHttpSuccess } from '@shared/http/http.mapper';

import {
  UpdateTodoItemDto,
  UpdateTodoItemResponse,
} from './update-todo-item.dto';

@Injectable()
export class UpdateTodoItemCommand implements CommandInterface {
  constructor(
    private db: MainDb,
    private todoItemService: TodoItemService,
  ) {}

  async exec(
    id: string,
    body: UpdateTodoItemDto,
  ): Promise<UpdateTodoItemResponse> {
    const item = await this.find(id);
    item.edit(body);

    await this.save(item);

    return toHttpSuccess({
      data: {
        todoItem: {
          attributes: todoItemToResponse(item),
        },
      },
    });
  }

  async save(item: TodoItem) {
    await this.todoItemService.save(item);
  }

  async find(id: string): Promise<TodoItem> {
    const item = await this.todoItemService.findOne(id);
    if (!item) {
      throw new ApiException(404, 'notfound');
    }

    return item;
  }
}
