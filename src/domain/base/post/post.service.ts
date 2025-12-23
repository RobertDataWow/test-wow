import { Injectable } from '@nestjs/common';

import { MainDb } from '@infra/db/db.main';

import { diff } from '@shared/common/common.func';

import { TodoItem } from './post.domain';
import { todoItemFromPgWithState, todoItemToPg } from './post.mapper';

@Injectable()
export class TodoItemService {
  constructor(private db: MainDb) {}

  async findOne(id: string) {
    const postPg = await this.db.read
      .selectFrom('todo_items')
      .selectAll()
      .where('id', '=', id)
      .executeTakeFirst();

    if (!postPg) {
      return null;
    }

    const post = todoItemFromPgWithState(postPg);

    return post;
  }

  async save(post: TodoItem) {
    this._validate(post);

    if (!post.isPersist) {
      await this._create(post);
    } else {
      await this._update(post.id, post);
    }

    post.setPgState(todoItemToPg);
  }

  async saveBulk(posts: TodoItem[]) {
    return Promise.all(posts.map((p) => this.save(p)));
  }

  private _validate(_post: TodoItem) {
    // no rule for now
  }

  private async _create(post: TodoItem) {
    await this.db.write
      //
      .insertInto('todo_items')
      .values(todoItemToPg(post))
      .execute();
  }
  private async _update(id: string, post: TodoItem) {
    const data = diff(post.pgState, todoItemToPg(post));
    if (!data) {
      return;
    }

    await this.db.write
      //
      .updateTable('todo_items')
      .set(data)
      .where('id', '=', id)
      .execute();
  }
}
