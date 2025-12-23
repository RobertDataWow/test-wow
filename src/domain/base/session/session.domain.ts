import type { ReqInfo } from '@infra/global/req-storage/req-storage.common';

import { DomainEntity } from '@shared/common/common.domain';
import { valueOr } from '@shared/common/common.func';

import type {
  SessionPg,
  SessionPlain,
  SessionUpdateData,
} from './session.type';

export class Session extends DomainEntity<SessionPg> {
  readonly id: string;
  readonly userId: string;
  readonly tokenHash: string;
  readonly deviceUid: string;
  readonly createdAt: Date;
  readonly expireAt: Date;
  readonly revokeAt: Date | null;
  readonly info: ReqInfo;

  constructor(plain: SessionPlain) {
    super();
    Object.assign(this, plain);
  }

  edit(data: SessionUpdateData) {
    const plain: SessionPlain = {
      id: this.id,
      userId: this.userId,
      tokenHash: valueOr(data.tokenHash, this.tokenHash),
      deviceUid: valueOr(data.deviceUid, this.deviceUid),
      createdAt: this.createdAt,
      expireAt: valueOr(data.expireAt, this.expireAt),
      revokeAt: valueOr(data.revokeAt, this.revokeAt),
      info: valueOr(data.info, this.info),
    };

    Object.assign(this, plain);
  }
}
