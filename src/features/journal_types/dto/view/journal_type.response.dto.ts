import { ClassSerializerContextOptions } from '@nestjs/common';
import { ApiProperty } from '@nestjs/swagger';
import { Expose, Type } from 'class-transformer';
import { JournalType } from 'src/db/entities/journal_types';
import { JournalFieldResponseDto } from './journal_field.response.dto';

type JournalTypeResponseType = Omit<JournalType, 'deletedAt' | 'journalFields'> & {
  journalFields: JournalFieldResponseDto[];
};

export class JournalTypeResponseDto implements JournalTypeResponseType {
  @ApiProperty({ type: 'number', example: 1, description: 'The unique journal type id' })
  @Expose()
  id: number;

  @ApiProperty({ type: 'string', example: 'Employee Records', description: 'Name of the journal type' })
  @Expose()
  name: string;

  @ApiProperty({
    type: 'string',
    example: 'Contains employee-related records and information',
    description: 'Description of the journal type',
  })
  @Expose()
  description: string;

  @Type(() => JournalFieldResponseDto)
  @ApiProperty({ type: [JournalFieldResponseDto], description: 'Fields defined for this journal type' })
  @Expose()
  journalFields: JournalFieldResponseDto[];

  static serializerOptions: ClassSerializerContextOptions = { strategy: 'excludeAll', type: JournalTypeResponseDto };
}
