import { Module } from '@nestjs/common';

import { CronModule } from './cron/cron.module';
import { DomainEventModule } from './domain-event/domain-event.module';

@Module({
  imports: [DomainEventModule, CronModule],
})
export class WorkerModule {}
