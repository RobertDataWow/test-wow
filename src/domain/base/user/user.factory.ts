import { faker } from '@faker-js/faker';

import { uuidV7 } from '@shared/common/common.crypto';
import { valueOr } from '@shared/common/common.func';

import type { User } from './user.domain';
import { userFromPlain } from './user.mapper';
import type { UserNewData, UserPlain } from './user.type';

export function newUser(data: UserNewData): User {
  return userFromPlain({
    id: uuidV7(),
    email: data.email,
    firstName: data.firstName,
    lastName: data.lastName,
    userStatus: valueOr(data.userStatus, 'ACTIVE'),
  });
}

export function newUsers(data: UserNewData[]) {
  return data.map((d) => newUser(d));
}

export function mockUser(data?: Partial<UserPlain>) {
  return userFromPlain({
    id: valueOr(data?.id, uuidV7()),
    email: valueOr(data?.email, faker.internet.email()),
    firstName: valueOr(data?.firstName, faker.person.firstName()),
    lastName: valueOr(data?.lastName, faker.person.lastName()),
    userStatus: valueOr(data?.userStatus, 'ACTIVE'),
  });
}

export function mockUsers(amount: number, data?: Partial<UserPlain>) {
  return Array(amount)
    .fill(0)
    .map(() => mockUser(data));
}
