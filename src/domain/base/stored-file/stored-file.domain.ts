import { getFileExtension } from '@shared/common/common.buffer';
import myDayjs from '@shared/common/common.dayjs';
import { DomainEntity } from '@shared/common/common.domain';
import { valueOr } from '@shared/common/common.func';

import type {
  StoredFilePg,
  StoredFilePlain,
  StoredFileUpdateData,
} from './stored-file.type';
import { getStoredFileKey } from './stored-file.util';

export class StoredFile extends DomainEntity<StoredFilePg> {
  readonly id: string;
  readonly refName: string;
  readonly keyPath: string;
  readonly ownerTable: string;
  readonly ownerId: string;
  readonly filename: string;
  readonly filesizeByte: number;
  readonly storageName: string;
  readonly isPublic: boolean;
  readonly createdAt: Date;
  readonly updatedAt: Date;
  readonly extension: string;
  readonly checksum: string | null;
  readonly presignUrl: string | null;
  readonly expireAt: Date | null;
  readonly mimeType: string | null;

  constructor(plain: StoredFilePlain) {
    super();
    Object.assign(this, plain);
  }

  edit(data: StoredFileUpdateData) {
    const plain: StoredFilePlain = {
      keyPath: getStoredFileKey({
        id: valueOr(data.id, this.id),
        ownerTable: this.ownerTable,
        isPublic: valueOr(data.isPublic, this.isPublic),
      }),
      ownerTable: this.ownerTable,
      storageName: this.storageName,
      presignUrl: this.presignUrl,
      createdAt: this.createdAt,
      updatedAt: myDayjs().toDate(),
      mimeType: this.mimeType,
      checksum: this.checksum,
      filesizeByte: this.filesizeByte,

      // dependency update
      id: valueOr(data.id, this.id),
      extension: data.filename
        ? getFileExtension(data.filename)
        : this.extension,

      // updated fields
      ownerId: valueOr(data.ownerId, this.ownerId),
      filename: valueOr(data.filename, this.filename),
      refName: valueOr(data.refName, this.refName),
      expireAt: valueOr(data.expireAt, this.expireAt),
      isPublic: valueOr(data.isPublic, this.isPublic),
    };

    Object.assign(this, plain);
  }

  isFileChanged() {
    return this.keyPath !== this.pgState?.key_path;
  }
}
