import type { Account } from '@domain/base/account/account.domain';
import { User } from '@domain/base/user/user.domain';

import { encodeUserJwt, isMatchedHash } from '@shared/common/common.crypto';
import myDayjs from '@shared/common/common.dayjs';
import { ApiException } from '@shared/http/http.exception';

export function signIn(account: Account, password: string) {
  const matched = isMatchedHash(password, account.password);
  if (!matched) {
    throw new ApiException(400, 'invalidAuth');
  }

  account.edit({
    lastSignedInAt: myDayjs().toDate(),
  });
}

export function getAccessToken(user: User) {
  return encodeUserJwt({ id: user.id });
}
