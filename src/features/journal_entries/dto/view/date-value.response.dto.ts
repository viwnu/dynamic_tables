import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';
import { EntryValueResponseDto } from './entry-value.response.dto';

export class DateValueResponseDto extends EntryValueResponseDto {
  @ApiProperty({ type: 'string', format: 'date', description: 'Date value (YYYY-MM-DD)' })
  @Expose()
  value: Date;
}
