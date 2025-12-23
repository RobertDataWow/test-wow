// ========== Response ==========
import { UserResponse } from '@domain/base/user/user.response';
import { ApiProperty } from '@nestjs/swagger';

import { ResourceData, SimpleResponse } from '@shared/common/common.response';

class UserData extends ResourceData(UserResponse) {}

class RefreshData {
  @ApiProperty({ type: () => UserData })
  user: UserData;

  @ApiProperty({ example: 'token' })
  token: string;
}

export class RefreshResponse extends SimpleResponse(RefreshData) {}
