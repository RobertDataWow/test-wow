import type { EB } from '@infra/db/db.common';

export function todoItemTableFilter(eb: EB<'todo_items'>) {
  // no base filter
  // use for soft delete, or other base filter
  return eb.and([]);
}
