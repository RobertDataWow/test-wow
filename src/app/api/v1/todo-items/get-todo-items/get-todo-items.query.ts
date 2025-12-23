import { todoItemPgToResponse } from '@domain/base/post/post.mapper';
import { UserService } from '@domain/base/user/user.service';
import { Injectable } from '@nestjs/common';

import { MainDb } from '@infra/db/db.main';

import { getPagination } from '@shared/common/common.pagination';
import { QueryInterface } from '@shared/common/common.type';
import { toHttpSuccess } from '@shared/http/http.mapper';

import { GetTodoItemsDto } from './get-todo-items.dto';

@Injectable()
export class GetTodoItemsQuery implements QueryInterface {
  constructor(
    private db: MainDb,
    private userService: UserService,
  ) {}

  async exec(query: GetTodoItemsDto) {
    const raw = await this.getRaw(query);

    return toHttpSuccess({
      data: {
        todoItems: {
          attributes: raw.result.map((r) => todoItemPgToResponse(r)),
        },
      },
      meta: {
        pagination: getPagination(raw.result, raw.totalCount, query.pagination),
      },
    });
  }

  async getRaw(query: GetTodoItemsDto) {
    const ids = await this.userService.findIds({
      filter: query.filter,
      pagination: query.pagination,
      sort: query.sort,
    });

    if (!ids) {
      return {
        result: [],
        totalCount: 0,
      };
    }

    const result = await this.db.read
      .selectFrom('todo_items')
      .selectAll()
      .execute();

    const totalCount = await this.userService.getCount(query.filter);

    return { result, totalCount };
  }
}
