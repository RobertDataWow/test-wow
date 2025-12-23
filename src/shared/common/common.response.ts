/* eslint-disable @typescript-eslint/no-empty-object-type */
import { ApiProperty } from '@nestjs/swagger';

import {
  PaginationMetaResponse,
  StandardResponse,
} from '@shared/http/http.response.dto';

type Constructor = new (...args: any[]) => {};

export function ResourceData<TBase extends Constructor>(Base: TBase) {
  class ResourceDataImplement {
    @ApiProperty({ type: () => Base })
    attributes: InstanceType<TBase>;
  }

  return ResourceDataImplement;
}

export function ResourceDataWithRelations<
  TBase extends Constructor,
  TRel extends Constructor,
>(Base: TBase, Rel: TRel) {
  class ResourceDataWithRelationsImplement {
    @ApiProperty({ type: () => Base })
    attributes: InstanceType<TBase>;

    @ApiProperty({ type: () => Rel })
    relations: InstanceType<TRel>;
  }

  return ResourceDataWithRelationsImplement;
}

export function SimpleResponse<TBase extends Constructor>(Base: TBase) {
  class SimpleResponseImplement extends StandardResponse {
    @ApiProperty({ type: () => Base })
    data: InstanceType<TBase>;
  }

  return SimpleResponseImplement;
}

export function PagedResponse<TBase extends Constructor>(Base: TBase) {
  class PagedResponseImplement extends StandardResponse {
    @ApiProperty({ type: () => Base })
    data: InstanceType<TBase>;

    @ApiProperty({ type: () => PaginationMetaResponse })
    meta: PaginationMetaResponse;
  }

  return PagedResponseImplement;
}
