import { UserResponse } from '@domain/base/user/user.response';
import { ApiProperty } from '@nestjs/swagger';
import z from 'zod';

import { ResourceData, SimpleResponse } from '@shared/common/common.response';
import { zodDto } from '@shared/zod/zod.util';

const zod = z.object({
  username: z.string(),
  password: z.string(),
});

export class SignInDto extends zodDto(zod) {}

class UserData extends ResourceData(UserResponse) {}

class SignInData {
  @ApiProperty({ type: () => UserData })
  user: UserData;

  @ApiProperty({ example: 'token' })
  token: string;
}

export class SignInResponse extends SimpleResponse(SignInData) {}
