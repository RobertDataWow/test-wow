import { shaHashstring, uuidV7 } from '@shared/common/common.crypto';
import myDayjs from '@shared/common/common.dayjs';
import { valueOr } from '@shared/common/common.func';

import { SESSION_DEFAULT_EXPIRY_SECONDS } from './session.constant';
import { Session } from './session.domain';
import { sessionFromPlain } from './session.mapper';
import type { SessionNewData, SessionPlain } from './session.type';

export function newSession(data: SessionNewData): Session {
  return sessionFromPlain({
    id: uuidV7(),
    userId: data.userId,
    tokenHash: shaHashstring(data.token),
    deviceUid: data.deviceUid,
    createdAt: myDayjs().toDate(),
    expireAt: valueOr(
      data.expireAt,
      myDayjs().add(SESSION_DEFAULT_EXPIRY_SECONDS, 'seconds').toDate(),
    ),
    revokeAt: null,
    info: data.info,
  });
}

export function newSessions(data: SessionNewData[]): Session[] {
  return data.map((d) => newSession(d));
}

export function mockSession(
  data?: Partial<SessionPlain> & { token?: string },
): Session {
  return sessionFromPlain({
    id: uuidV7(),
    userId: valueOr(data?.userId, uuidV7()),
    tokenHash: valueOr(shaHashstring(data?.token), shaHashstring('token')),
    deviceUid: valueOr(data?.deviceUid, 'test'),
    createdAt: myDayjs().toDate(),
    expireAt: valueOr(
      data?.expireAt,
      myDayjs().add(SESSION_DEFAULT_EXPIRY_SECONDS, 'seconds').toDate(),
    ),
    revokeAt: null,
    info: valueOr(data?.info, {
      geoIp: null,
      ua: { browser: '', device: '', ip: 'test' },
    }),
  });
}
