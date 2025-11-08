import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';
import { EntryValueResponseDto } from './entry-value.response.dto';

export class BooleanValueResponseDto extends EntryValueResponseDto {
  @ApiProperty({ type: 'boolean', description: 'Boolean value' })
  @Expose()
  value: boolean;
}
