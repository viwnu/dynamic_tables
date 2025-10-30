import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsOptional, IsDefined, Length } from 'class-validator';
import { Type } from 'class-transformer';
import { ValidateNested } from 'class-validator';
import { JournalFieldInput } from './journal-field.input';

export class CreateJournalTypeDto {
  @ApiProperty({
    type: 'string',
    example: 'Заявка на кредит',
    description: 'Название типа журнала',
  })
  @IsDefined()
  @IsString()
  @Length(1, 100)
  name: string;

  @ApiProperty({
    type: 'string',
    example: 'Форма для подачи заявки на кредит',
    required: false,
    description: 'Описание типа журнала',
  })
  @IsOptional()
  @IsString()
  @Length(0, 500)
  description?: string;

  @ApiProperty({
    type: [JournalFieldInput],
    example: [
      { fieldName: 'Сумма', fieldType: 'number', isRequired: true },
      { fieldName: 'Цель', fieldType: 'string', isRequired: true },
      { fieldName: 'Согласен', fieldType: 'boolean', isRequired: false },
    ],
    description: 'Список полей, которые будут создаваться для этого типа журнала',
  })
  @IsDefined()
  @Type(() => JournalFieldInput)
  @ValidateNested({ each: true })
  fields: JournalFieldInput[];
}
