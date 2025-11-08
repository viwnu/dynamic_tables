import { ApiProperty, PickType } from '@nestjs/swagger';
import { CreateJournalEntryDto, UpdateJournalEntryFieldInput } from '.';
import { IsDefined, IsArray, Validate } from 'class-validator';
import { UpdateFieldsValidator } from '../../validators';

export class UpdateJournalEntryDto extends PickType(CreateJournalEntryDto, ['journalType']) {
  @ApiProperty({
    type: [UpdateJournalEntryFieldInput],
    description: 'Array of field values for the entry',
  })
  @IsDefined()
  @IsArray()
  @Validate(UpdateFieldsValidator)
  fields: UpdateJournalEntryFieldInput[];
}
