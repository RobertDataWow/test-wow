import myDayjs from '@shared/common/common.dayjs';
import { DomainEntity } from '@shared/common/common.domain';
import { valueOr } from '@shared/common/common.func';

import type {
  TodoItemPg,
  TodoItemPlain,
  TodoItemUpdateData,
} from './post.type';

export class TodoItem extends DomainEntity<TodoItemPg> {
  readonly id: string;
  readonly createdAt: Date;
  readonly updatedAt: Date;
  readonly title: string;
  readonly details: string;
  readonly isDone: boolean;
  readonly createdById: string;

  constructor(plain: TodoItemPlain) {
    super();
    Object.assign(this, plain);
  }

  edit(data: TodoItemUpdateData) {
    const plain: TodoItemPlain = {
      id: this.id,
      createdAt: this.createdAt,
      updatedAt: myDayjs().toDate(),
      createdById: this.createdById,

      // update able
      isDone: valueOr(data.isDone, this.isDone),
      title: valueOr(data.title, this.title),
      details: valueOr(data.details, this.details),
    };

    Object.assign(this, plain);
  }
}
