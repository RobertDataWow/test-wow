import {
  Body,
  Controller,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { ApiResponse } from '@nestjs/swagger';

import { UserClaims } from '@infra/middleware/jwt/jwt.common';

import { CreateTodoItemCommand } from './create-todo-item/create-todo-item.command';
import { CreateTodoItemDto } from './create-todo-item/create-todo-item.dto';
import {
  GetTodoItemsDto,
  GetTodoItemsResponse,
} from './get-todo-items/get-todo-items.dto';
import { GetTodoItemsQuery } from './get-todo-items/get-todo-items.query';
import { UpdateTodoItemCommand } from './update-todo-item/update-todo-item.command';
import { UpdateTodoItemDto } from './update-todo-item/update-todo-item.dto';

@Controller({
  path: 'todo-items',
  version: '1',
})
export class TodoItemsV1Controller {
  constructor(
    private getTodoItemsQuery: GetTodoItemsQuery,
    private createTodoItemCommand: CreateTodoItemCommand,
    private updateTodoItemCommand: UpdateTodoItemCommand,
  ) {}

  @Get()
  @ApiResponse({ type: () => GetTodoItemsResponse })
  async getTodoItem(@Query() query: GetTodoItemsDto) {
    return this.getTodoItemsQuery.exec(query);
  }

  @Post()
  async createTodoItem(
    @UserClaims() claims: UserClaims,
    @Body() body: CreateTodoItemDto,
  ) {
    return this.createTodoItemCommand.exec(claims, body);
  }

  @Patch(':id')
  async updateTodoItem(
    @Param('id', ParseUUIDPipe) id: string,
    @UserClaims() claims: UserClaims,
    @Body() body: UpdateTodoItemDto,
  ) {
    return this.updateTodoItemCommand.exec(id, body);
  }
}
