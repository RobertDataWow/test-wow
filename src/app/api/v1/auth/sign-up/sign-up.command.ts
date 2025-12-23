import { Account } from '@domain/base/account/account.domain';
import { newAccount } from '@domain/base/account/account.factory';
import { AccountService } from '@domain/base/account/account.service';
import { User } from '@domain/base/user/user.domain';
import { newUser } from '@domain/base/user/user.factory';
import { userToResponse } from '@domain/base/user/user.mapper';
import { UserService } from '@domain/base/user/user.service';
import { getAccessToken, signIn } from '@domain/logic/auth/auth.util';
import { Injectable } from '@nestjs/common';

import { TransactionService } from '@infra/db/transaction/transaction.service';
import { Idempotency } from '@infra/middleware/idempotent/idempotent.common';

import { valueOr } from '@shared/common/common.func';
import { CommandInterface } from '@shared/common/common.type';
import { toHttpSuccess } from '@shared/http/http.mapper';

import { SignUpResponse, SignupDto } from './sign-up.dto';

type Entity = {
  account: Account;
  user: User;
};

@Injectable()
export class SignUpCommand implements CommandInterface {
  constructor(
    //
    private accountService: AccountService,
    private userService: UserService,
    private transactionService: TransactionService,
  ) {}

  async exec(idx: Idempotency, body: SignupDto): Promise<SignUpResponse> {
    const user = newUser({
      email: valueOr(body.user.email, body.account.username),
      firstName: body.user.firstName,
      lastName: body.user.lastName,
    });

    const account = newAccount({
      userId: user.id,
      username: body.account.username,
      password: body.account.password,
    });

    signIn(account, body.account.password);
    const token = getAccessToken(user);

    if (idx.isOriginal) {
      await this.save({
        user,
        account,
      });
    }

    return toHttpSuccess({
      data: {
        user: {
          attributes: userToResponse(user),
        },
        token,
      },
    });
  }

  async save({ user, account }: Entity) {
    await this.transactionService.transaction(async () => {
      await this.userService.save(user);
      await this.accountService.save(account);
    });
  }
}
