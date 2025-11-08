import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';
import { EntryValueResponseDto } from './entry-value.response.dto';

export class LongStringValueResponseDto extends EntryValueResponseDto {
  @ApiProperty({ type: 'string', description: 'Long string value' })
  @Expose()
  value: string;
}
