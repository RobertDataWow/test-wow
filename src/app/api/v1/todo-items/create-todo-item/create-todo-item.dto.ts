import z from 'zod';

import { zodDto } from '@shared/zod/zod.util';

const zod = z.object({
  title: z.string(),
  details: z.string(),
});

export class CreateTodoItemDto extends zodDto(zod) {}
