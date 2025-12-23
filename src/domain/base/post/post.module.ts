import { Module } from '@nestjs/common';

import { TodoItemService } from './post.service';

@Module({
  providers: [TodoItemService],
  exports: [TodoItemService],
})
export class PostModule {}
