import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';
import { EntryValueResponseDto } from './entry-value.response.dto';

export class StringValueResponseDto extends EntryValueResponseDto {
  @ApiProperty({ type: 'string', description: 'String value' })
  @Expose()
  value: string;
}
