import { ApiProperty } from '@nestjs/swagger';

export class AccountResponse {
  @ApiProperty({ example: '' })
  id: string;

  @ApiProperty({ example: '' })
  createdAt: string;

  @ApiProperty({ example: '' })
  updatedAt: string;

  @ApiProperty({ example: '' })
  lastSignedInAt: string | null;
}
