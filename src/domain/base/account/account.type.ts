import { Accounts } from '@infra/db/db';
import type { DBModel } from '@infra/db/db.common';

import type {
  Plain,
  Serialized,
  WithPgState,
} from '@shared/common/common.type';

import { Account } from './account.domain';

export type AccountPg = DBModel<Accounts>;
export type AccountPlain = Plain<Account>;
export type AccountJson = Serialized<AccountPlain>;
export type AccountJsonState = WithPgState<AccountJson, AccountPg>;

export type AccountNewData = {
  username: string;
  password: string;
  userId: string;
};

export type AccountUpdateData = {
  username?: string;
  password?: string;
  lastSignedInAt?: Date | null;
};
