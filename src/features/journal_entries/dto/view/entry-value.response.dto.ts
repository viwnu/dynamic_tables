import { ClassSerializerContextOptions } from '@nestjs/common';
import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';

// Minimal base DTO for a single field value in a journal entry
export class EntryValueResponseDto {
  @ApiProperty({ type: 'number', description: 'The id of the journal field' })
  @Expose()
  journalFieldId: number;

  static serializerOptions: ClassSerializerContextOptions = { strategy: 'excludeAll', type: EntryValueResponseDto };
}
