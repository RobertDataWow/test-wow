import { AccountModule } from './base/account/account.module';
import { MessageTaskModule } from './base/message-task/message-task.module';
import { PostModule } from './base/post/post.module';
import { SessionModule } from './base/session/session.module';
import { StoredFileModule } from './base/stored-file/stored-file.module';
import { UserModule } from './base/user/user.module';
import { QueueModule } from './queue/queue.module';

export const DOMAIN_PROVIDER = [
  //
  AccountModule,
  UserModule,
  PostModule,
  SessionModule,
  StoredFileModule,
  MessageTaskModule,

  //
  QueueModule,
];
