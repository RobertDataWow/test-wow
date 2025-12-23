import { toDate, toResponseDate } from '@shared/common/common.transformer';

import { Account } from './account.domain';
import type { AccountResponse } from './account.response';
import type {
  AccountJson,
  AccountJsonState,
  AccountPg,
  AccountPlain,
} from './account.type';

export function accountFromPg(data: AccountPg): Account {
  const plain: AccountPlain = {
    id: data.id,
    createdAt: toDate(data.created_at),
    updatedAt: toDate(data.updated_at),
    username: data.username,
    password: data.password,
    userId: data.user_id,
    lastSignedInAt: data.last_signed_in_at
      ? new Date(data.last_signed_in_at)
      : null,
  };

  return new Account(plain);
}

export function accountFromPgWithState(pg: AccountPg): Account {
  return accountFromPg(pg).setPgState(accountToPg);
}

export function accountFromPlain(data: AccountPlain): Account {
  const plain: AccountPlain = {
    id: data.id,
    createdAt: data.createdAt,
    updatedAt: data.updatedAt,
    username: data.username,
    password: data.password,
    lastSignedInAt: data.lastSignedInAt,
    userId: data.userId,
  };

  return new Account(plain);
}

export function accountFromJson(data: AccountJson): Account {
  const plain: AccountPlain = {
    id: data.id,
    createdAt: toDate(data.createdAt),
    updatedAt: toDate(data.updatedAt),
    username: data.username,
    password: data.password,
    lastSignedInAt: data.lastSignedInAt ? toDate(data.lastSignedInAt) : null,
    userId: data.userId,
  };

  return new Account(plain);
}

export function accountToPg(data: Account): AccountPg {
  return {
    id: data.id,
    created_at: data.createdAt.toISOString(),
    username: data.username,
    last_signed_in_at: data.lastSignedInAt?.toISOString() || null,
    password: data.password,
    updated_at: data.updatedAt.toISOString(),
    user_id: data.userId,
  };
}

export function accountToPlain(data: Account): AccountPlain {
  return {
    id: data.id,
    createdAt: data.createdAt,
    username: data.username,
    lastSignedInAt: data.lastSignedInAt,
    password: data.password,
    updatedAt: data.updatedAt,
    userId: data.userId,
  };
}

export function accountToResponse(data: Account): AccountResponse {
  return {
    id: data.id,
    createdAt: toResponseDate(data.createdAt),
    lastSignedInAt: data.lastSignedInAt
      ? toResponseDate(data.lastSignedInAt)
      : null,
    updatedAt: toResponseDate(data.updatedAt),
  };
}

export function accountPgToResponse(data: AccountPg): AccountResponse {
  return {
    id: data.id,
    createdAt: toResponseDate(data.created_at),
    lastSignedInAt: data.last_signed_in_at
      ? toResponseDate(data.last_signed_in_at)
      : null,
    updatedAt: toResponseDate(data.updated_at),
  };
}

export function accountToJson(data: Account): AccountJson {
  return {
    id: data.id,
    createdAt: data.createdAt.toISOString(),
    username: data.username,
    userId: data.userId,
    lastSignedInAt: data.lastSignedInAt
      ? data.lastSignedInAt.toISOString()
      : null,
    password: data.password,
    updatedAt: data.updatedAt.toISOString(),
  };
}

export function userToJsonWithState(data: Account): AccountJsonState {
  return {
    state: data.pgState,
    data: accountToJson(data),
  };
}
