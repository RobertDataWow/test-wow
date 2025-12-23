import type { UsersStatus } from '@infra/db/db';
import { EB } from '@infra/db/db.common';

import { UnionArray } from '@shared/common/common.type';

export const USER_STATUS: UnionArray<UsersStatus> = [
  'ACTIVE',
  'INACTIVE',
] as const;

export function usersTableFilter(eb: EB<'users'>) {
  // no base filter
  // use for soft delete, or other base filter
  return eb.and([]);
}
