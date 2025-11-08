import { ApiProperty } from '@nestjs/swagger';
import { IsDefined, IsInt, IsOptional, IsPositive, Validate } from 'class-validator';
import { FIELD_TYPE } from 'src/types/field.type';
import { FieldValueValidator } from '../../validators';

export class JournalEntryFieldInput {
  @ApiProperty({ type: 'number', example: 1, description: 'ID of the journal field (from journal type)' })
  @IsDefined()
  @IsInt()
  @IsPositive()
  journalFieldId: number;

  @IsDefined()
  fieldType: FIELD_TYPE;

  @IsDefined()
  fieldName: string;

  @IsDefined()
  isRequired: boolean;

  @IsOptional()
  description?: string;

  @ApiProperty({
    type: 'string',
    example: '10000',
    description: 'Value for the field (validated according to fieldType)',
  })
  @Validate(FieldValueValidator)
  value: any;
}
