import { Account } from '@domain/base/account/account.domain';
import { accountFromPgWithState } from '@domain/base/account/account.mapper';
import { AccountService } from '@domain/base/account/account.service';
import { Session } from '@domain/base/session/session.domain';
import { SessionService } from '@domain/base/session/session.service';
import { User } from '@domain/base/user/user.domain';
import {
  userFromPgWithState,
  userToResponse,
} from '@domain/base/user/user.mapper';
import { UserService } from '@domain/base/user/user.service';
import { getAccessToken, signIn } from '@domain/logic/auth/auth.util';
import { DomainEventQueue } from '@domain/queue/domain-event/domain-event.queue';
import { Injectable } from '@nestjs/common';
import { jsonObjectFrom } from 'kysely/helpers/postgres';

import { MainDb } from '@infra/db/db.main';
import { TransactionService } from '@infra/db/transaction/transaction.service';

import { CommandInterface } from '@shared/common/common.type';
import { ApiException } from '@shared/http/http.exception';
import { toHttpSuccess } from '@shared/http/http.mapper';

import { SignInDto, SignInResponse } from './sign-in.dto';

type Entity = {
  user: User;
  account: Account;
  session: Session;
};

@Injectable()
export class SignInCommand implements CommandInterface {
  constructor(
    private db: MainDb,
    private sessionService: SessionService,
    private userService: UserService,
    private accountService: AccountService,
    private transactionService: TransactionService,
    private domainEventQueue: DomainEventQueue,
  ) {}

  async exec(
    body: SignInDto,
  ): Promise<{ plainToken: string; response: SignInResponse }> {
    const { entity, token } = await this.find(body.username);
    signIn(entity.account, body.password);

    await this.save(entity);
    this.domainEventQueue.addJobSample({ key: entity.account.username });

    return {
      response: toHttpSuccess({
        data: {
          user: {
            attributes: userToResponse(entity.user),
          },
          token: getAccessToken(entity.user),
        },
      }),
      plainToken: token,
    };
  }

  async find(username: string): Promise<{ entity: Entity; token: string }> {
    const pg = await this.db.read
      //
      .selectFrom('accounts')
      .selectAll('accounts')
      .select((q) =>
        jsonObjectFrom(
          q
            .selectFrom('users')
            .selectAll()
            .whereRef('users.id', '=', 'accounts.user_id'),
        )
          .$notNull()
          .as('user'),
      )
      .where('username', '=', username)
      .executeTakeFirst();

    if (!pg) {
      throw new ApiException(400, 'usersNotFound');
    }

    const user = userFromPgWithState(pg.user);
    const { session, token } = this.sessionService.newSession(user.id);

    return {
      entity: {
        user: userFromPgWithState(pg.user),
        account: accountFromPgWithState(pg),
        session,
      },
      token,
    };
  }

  async save({ user, session, account }: Entity) {
    await this.transactionService.transaction(async () => {
      await this.userService.save(user);
      await this.accountService.save(account);
      await this.sessionService.save(session);
      await this.sessionService.revokeAllOtherSession(session);
    });
  }
}
