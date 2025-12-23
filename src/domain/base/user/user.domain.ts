import { UsersStatus } from '@infra/db/db';

import { DomainEntity } from '@shared/common/common.domain';
import { valueOr } from '@shared/common/common.func';

import type { UserPg, UserPlain, UserUpdateData } from './user.type';

export class User extends DomainEntity<UserPg> {
  readonly id: string;
  readonly email: string;
  readonly firstName: string;
  readonly lastName: string;
  readonly userStatus: UsersStatus;

  constructor(plain: UserPlain) {
    super();
    Object.assign(this, plain);
  }

  edit(data: UserUpdateData) {
    const plain: UserPlain = {
      id: this.id,

      // update able
      userStatus: valueOr(data.userStatus, this.userStatus),
      email: valueOr(data.email, this.email),
      firstName: valueOr(data.firstName, this.firstName),
      lastName: valueOr(data.lastName, this.lastName),
    };

    Object.assign(this, plain);
  }

  getFullName(): string {
    return `${this.firstName} ${this.lastName}`;
  }
}
