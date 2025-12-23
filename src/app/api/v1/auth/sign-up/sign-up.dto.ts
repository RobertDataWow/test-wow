import { UserResponse } from '@domain/base/user/user.response';
import { ApiProperty } from '@nestjs/swagger';
import z from 'zod';

import { ResourceData, SimpleResponse } from '@shared/common/common.response';
import { zodDto } from '@shared/zod/zod.util';

const zod = z.object({
  account: z.object({
    username: z.string(),
    password: z.string(),
  }),
  user: z.object({
    email: z.email().optional(),
    firstName: z.string(),
    lastName: z.string(),
  }),
});

export class SignupDto extends zodDto(zod) {}

// ====== Response =====

class SignUpUserData extends ResourceData(UserResponse) {}

class SignUpData {
  @ApiProperty({ type: () => SignUpUserData })
  user: SignUpUserData;

  @ApiProperty({ example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...' })
  token: string;
}
export class SignUpResponse extends SimpleResponse(SignUpData) {}
