import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsOptional, IsEnum, IsDefined, Length, IsBoolean } from 'class-validator';

export class JournalFieldInput {
  @ApiProperty({
    type: 'string',
    example: 'Сумма кредита',
    description: 'Название поля (уникально внутри типа журнала)',
  })
  @IsDefined()
  @IsString()
  @Length(1, 100)
  fieldName: string;

  @ApiProperty({
    type: 'string',
    enum: ['number', 'string', 'long_string', 'boolean', 'enum', 'date', 'timestamp'],
    example: 'number',
    description: 'Тип данных поля',
  })
  @IsDefined()
  @IsEnum(['number', 'string', 'long_string', 'boolean', 'enum', 'date', 'timestamp'])
  fieldType: 'number' | 'string' | 'long_string' | 'boolean' | 'enum' | 'date' | 'timestamp';

  @ApiProperty({
    type: 'boolean',
    example: true,
    required: false,
    description: 'Обязательно ли поле для заполнения',
  })
  @IsOptional()
  @IsBoolean()
  isRequired?: boolean;

  @ApiProperty({
    type: 'string',
    example: 'Укажите сумму в рублях',
    required: false,
    description: 'Описание поля для пользователя',
  })
  @IsOptional()
  @IsString()
  @Length(0, 500)
  description?: string;
}
