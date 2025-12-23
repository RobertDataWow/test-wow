import type { EB } from '@infra/db/db.common';

export function accountsTableFilter(eb: EB<'accounts'>) {
  // no base filter
  // use for soft delete, or other base filter
  return eb.and([]);
}
