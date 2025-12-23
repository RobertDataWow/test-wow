import { todoItemTableFilter } from '@domain/base/post/post.util';
import { jsonArrayFrom } from 'kysely/helpers/postgres';
import z from 'zod';

import { SelectQB } from '@infra/db/db.common';

import { getIncludesZod } from '@shared/zod/zod.util';

export const todoItemsV1IncludesZod = getIncludesZod([
  'posts',
  'posts.comments',
]);

export function todoItemsV1InclusionQb(
  qb: SelectQB<'todo_items'>,
  includes: z.infer<typeof todoItemsV1IncludesZod>,
) {
  return qb.$if(includes.has('posts'), (q) =>
    q.select((eb) =>
      jsonArrayFrom(eb.selectFrom('todo_items').where(todoItemTableFilter)).as(
        'posts',
      ),
    ),
  );
}
