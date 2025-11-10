import { ApiProperty } from '@nestjs/swagger';
import { IsDefined, IsNumber, IsArray, IsPositive, Validate } from 'class-validator';
import { JournalEntryFieldInput } from '.';
import { JournalType } from 'src/db/entities/journal_types';
import { FieldsValidator } from '../../validators';

export class CreateJournalEntryDto {
  @ApiProperty({ type: 'number', example: 1, description: 'ID of the journal type to create entry for' })
  @IsDefined()
  @IsNumber()
  @IsPositive()
  journalTypeId: number;

  @ApiProperty({
    type: 'array',
    items: {
      type: 'object',
      properties: {
        journalFieldId: { type: 'number', example: 1, description: 'ID of the journal field (from journal type)' },
        value: {
          example: '10000',
          description: 'Value for the field (validated according to fieldType)',
        },
      },
    },
    description: 'Array of field values for the entry',
  })
  @IsDefined()
  @IsArray()
  @Validate(FieldsValidator)
  fields: JournalEntryFieldInput[];

  @IsDefined()
  journalType: JournalType;
}
