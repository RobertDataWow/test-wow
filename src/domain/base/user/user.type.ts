import type { Users, UsersStatus } from '@infra/db/db';
import type { DBModel } from '@infra/db/db.common';

import type {
  Plain,
  Serialized,
  WithPgState,
} from '@shared/common/common.type';

import type { User } from './user.domain';

export type UserPg = DBModel<Users>;
export type UserPlain = Plain<User>;
export type UserJson = Serialized<UserPlain>;
export type UserJsonState = WithPgState<UserJson, UserPg>;

export type UserNewData = {
  email: string;
  firstName: string;
  lastName: string;
  userStatus?: UsersStatus;
};

export type UserUpdateData = {
  email?: string;
  firstName?: string;
  lastName?: string;
  userStatus?: UsersStatus;
};
