import { Module } from '@nestjs/common';

import { CreateTodoItemCommand } from './create-todo-item/create-todo-item.command';
import { GetTodoItemsQuery } from './get-todo-items/get-todo-items.query';
import { TodoItemsV1Controller } from './todo-items.v1.controller';
import { UpdateTodoItemCommand } from './update-todo-item/update-todo-item.command';

@Module({
  providers: [GetTodoItemsQuery, CreateTodoItemCommand, UpdateTodoItemCommand],
  controllers: [TodoItemsV1Controller],
})
export class TodoItemsV1Module {}
