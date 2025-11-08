import { ApiProperty } from '@nestjs/swagger';

export class IdResponseDto {
  @ApiProperty({
    example: 1,
    type: 'number',
    description: 'id данных',
  })
  id: number;
}
