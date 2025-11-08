import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';
import { EntryValueResponseDto } from './entry-value.response.dto';

export class NumberValueResponseDto extends EntryValueResponseDto {
  @ApiProperty({ type: 'number', description: 'Numeric value' })
  @Expose()
  value: number;
}
