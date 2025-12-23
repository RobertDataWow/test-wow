import { ApiProperty } from '@nestjs/swagger';

import { UsersStatus } from '@infra/db/db';

export class UserResponse {
  @ApiProperty({ example: '' })
  id: string;

  @ApiProperty({ example: 'john.doe@example.com' })
  email: string;

  @ApiProperty({ example: 'John' })
  firstName: string;

  @ApiProperty({ example: 'Doe' })
  lastName: string;

  @ApiProperty({ example: 'John Doe' })
  fullName: string;

  @ApiProperty({ example: 'ACTIVE' })
  userStatus: UsersStatus;
}
