import { faker } from '@faker-js/faker';

import { DEFAULT_PASSWORD, TEST_USER_ID } from '@shared/common/common.constant';
import { hashString, uuidV7 } from '@shared/common/common.crypto';
import myDayjs from '@shared/common/common.dayjs';
import { valueOr } from '@shared/common/common.func';

import type { Account } from './account.domain';
import { accountFromPlain } from './account.mapper';
import type { AccountNewData, AccountPlain } from './account.type';

export function newAccount(data: AccountNewData): Account {
  return accountFromPlain({
    id: uuidV7(),
    createdAt: myDayjs().toDate(),
    updatedAt: myDayjs().toDate(),
    username: data.username,
    password: hashString(data.password),
    lastSignedInAt: null,
    userId: data.userId,
  });
}

export function newAccounts(data: AccountNewData[]) {
  return data.map((d) => newAccount(d));
}

export function mockTestAccount() {
  return mockAccount({
    id: TEST_USER_ID,
    username: 'testuser@example.com',
    password: DEFAULT_PASSWORD,
  });
}

export function mockAccount(data?: Partial<AccountPlain>) {
  return accountFromPlain({
    id: valueOr(data?.id, uuidV7()),
    createdAt: valueOr(data?.createdAt, myDayjs().toDate()),
    updatedAt: valueOr(data?.updatedAt, myDayjs().toDate()),
    username: valueOr(data?.username, faker.internet.username()),
    userId: valueOr(data?.userId, uuidV7()),
    password: data?.password
      ? hashString(data.password)
      : hashString('password'),
    lastSignedInAt: valueOr(data?.lastSignedInAt, null),
  });
}

export function mockAccounts(amount: number, data?: Partial<AccountPlain>) {
  return Array(amount)
    .fill(0)
    .map(() => mockAccount(data));
}
