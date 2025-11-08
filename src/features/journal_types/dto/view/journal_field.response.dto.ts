import { ClassSerializerContextOptions } from '@nestjs/common';
import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';
import { JournalField } from 'src/db/entities/journal_fields';
import { FIELD_TYPE } from 'src/types/field.type';

export class JournalFieldResponseDto implements Omit<JournalField, 'deletedAt' | 'journalType'> {
  @ApiProperty({ type: 'number', example: 1, description: 'The unique journal field id' })
  @Expose()
  id: number;

  @ApiProperty({ type: 'string', example: 'firstName', description: 'Field name in the system' })
  @Expose()
  fieldName: string;

  @ApiProperty({ type: 'string', example: 'string', description: 'Type of the journal field (string, number, date, etc.)' })
  @Expose()
  fieldType: FIELD_TYPE;

  @ApiProperty({ type: 'boolean', example: true, description: 'Whether the field is required' })
  @Expose()
  isRequired: boolean;

  @ApiProperty({ type: 'string', example: 'Employee first name', description: 'Description of the field' })
  @Expose()
  description: string;

  static serializerOptions: ClassSerializerContextOptions = { strategy: 'excludeAll', type: JournalFieldResponseDto };
}
