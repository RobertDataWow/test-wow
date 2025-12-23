import { newAccount } from '@domain/base/account/account.factory';
import { AccountService } from '@domain/base/account/account.service';
import { newUser } from '@domain/base/user/user.factory';
import { UserService } from '@domain/base/user/user.service';
import { Command, CommandRunner } from 'nest-commander';

import { TransactionService } from '@infra/db/transaction/transaction.service';

@Command({
  name: 'initials:seed',
  description: 'Create record in initials table',
})
export class InitialsCliSeed extends CommandRunner {
  constructor(
    private transactionService: TransactionService,

    private userService: UserService,
    private accountService: AccountService,
  ) {
    super();
  }

  async run(_passedParams: string[]): Promise<void> {
    try {
      await this.transactionService.transaction(async () => this._initAll());
      console.log('==================================');
      console.log('seeding complete...');
      console.log('==================================');
    } catch (error) {
      console.log('==================================');
      console.log(error);
      console.log('==================================');
    }
  }

  private async _initAll(): Promise<void> {
    const superAdmin = newUser({
      email: 'superadmin@example.com',
      firstName: 'superadmin',
      lastName: 'superadmin',
    });
    const superAdminAccount = newAccount({
      username: superAdmin.email,
      password: 'password',
      userId: superAdmin.id,
    });

    await this.userService.saveBulk([superAdmin]);
    await this.accountService.saveBulk([superAdminAccount]);
  }
}
