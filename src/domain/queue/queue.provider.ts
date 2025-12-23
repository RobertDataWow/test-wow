import { Provider } from '@nestjs/common';

import { DomainEventQueue } from './domain-event/domain-event.queue';

export const QUEUE_PROVIDER: Provider[] = [
  //
  DomainEventQueue,
];
