import { ApiProperty, OmitType } from '@nestjs/swagger';
import { JournalEntryFieldInput } from './journal-entry-field.input';
import { IsBoolean, IsOptional, Validate } from 'class-validator';
import { UpdateFieldValueValidator } from '../../validators';

export class UpdateJournalEntryFieldInput extends OmitType(JournalEntryFieldInput, ['value']) {
  @ApiProperty({
    type: 'string',
    example: '10000',
    required: false,
    description: 'Value for the field (validated according to fieldType)',
  })
  @Validate(UpdateFieldValueValidator)
  value: any;

  @ApiProperty({
    type: 'boolean',
    example: true,
    required: false,
    description: 'Flag for delete property if it not required',
  })
  @IsOptional()
  @IsBoolean()
  deleteField: true;
}
