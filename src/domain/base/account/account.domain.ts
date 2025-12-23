import { hashString } from '@shared/common/common.crypto';
import myDayjs from '@shared/common/common.dayjs';
import { DomainEntity } from '@shared/common/common.domain';
import { valueOr } from '@shared/common/common.func';

import type {
  AccountPg,
  AccountPlain,
  AccountUpdateData,
} from './account.type';

export class Account extends DomainEntity<AccountPg> {
  readonly id: string;
  readonly createdAt: Date;
  readonly updatedAt: Date;
  readonly username: string;
  readonly password: string;
  readonly lastSignedInAt: Date | null;
  readonly userId: string;

  constructor(plain: AccountPlain) {
    super();
    Object.assign(this, plain);
  }

  edit(data: AccountUpdateData) {
    const plain: AccountPlain = {
      id: this.id,
      createdAt: this.createdAt,
      updatedAt: myDayjs().toDate(),
      userId: this.userId,

      // update able
      username: valueOr(data.username, this.username),
      password: data.password ? hashString(data.password) : this.password,
      lastSignedInAt: valueOr(data.lastSignedInAt, this.lastSignedInAt),
    };

    Object.assign(this, plain);
  }
}
