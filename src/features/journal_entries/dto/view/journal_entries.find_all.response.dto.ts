import { ClassSerializerContextOptions } from '@nestjs/common';
import { ApiProperty } from '@nestjs/swagger';
import { Expose, Type } from 'class-transformer';
import { JournalEntryResponseDto } from './journal-entry.response.dto';

export class JournalEntriesFindAllResponseDTO {
  @ApiProperty({ type: 'number', example: 10, description: 'The total number of  funded entries' })
  @Expose()
  count: number;

  @Type(() => JournalEntryResponseDto)
  @ApiProperty({ type: [JournalEntryResponseDto], description: 'All filtered journal entries' })
  @Expose()
  entries: JournalEntryResponseDto[];
  static serializerOptions: ClassSerializerContextOptions = { strategy: 'excludeAll', type: JournalEntriesFindAllResponseDTO };
}
