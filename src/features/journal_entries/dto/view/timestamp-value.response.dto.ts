import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';
import { EntryValueResponseDto } from './entry-value.response.dto';

export class TimestampValueResponseDto extends EntryValueResponseDto {
  @ApiProperty({ type: 'string', format: 'date-time', description: 'Timestamp value' })
  @Expose()
  value: Date;
}
