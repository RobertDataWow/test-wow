import { Module } from '@nestjs/common';

import { AuthV1Module } from './auth/auth.v1.module';
import { TodoItemsV1Module } from './todo-items/todo-items.v1.module';

@Module({
  imports: [AuthV1Module, TodoItemsV1Module],
})
export class V1Module {}
