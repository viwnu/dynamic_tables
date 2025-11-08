import { ClassSerializerContextOptions } from '@nestjs/common';
import { ApiProperty } from '@nestjs/swagger';
import { Expose, Type, Transform } from 'class-transformer';
import { JournalTypeResponseDto } from 'src/features/journal_types/dto/view/journal_type.response.dto';
import { StringValueResponseDto } from './string-value.response.dto';
import { NumberValueResponseDto } from './number-value.response.dto';
import { BooleanValueResponseDto } from './boolean-value.response.dto';
import { DateValueResponseDto } from './date-value.response.dto';
import { TimestampValueResponseDto } from './timestamp-value.response.dto';
import { LongStringValueResponseDto } from './long-string-value.response.dto';

export class JournalEntryResponseDto {
  @ApiProperty({ type: 'number', example: 1, description: 'The entry id' })
  @Expose()
  id: number;

  @Type(() => JournalTypeResponseDto)
  @ApiProperty({ type: JournalTypeResponseDto, description: 'Journal type metadata' })
  @Expose()
  journalType: JournalTypeResponseDto;

  @ApiProperty({ type: 'string', example: '2025-09-27T11:38:20.901Z', description: 'Entry creation timestamp' })
  @Expose()
  createdAt: Date;

  @Type(() => StringValueResponseDto)
  @Transform(({ value }) => (Array.isArray(value) && value.length === 0 ? undefined : value), { toPlainOnly: true })
  @ApiProperty({ type: [StringValueResponseDto], description: 'String typed values for this entry' })
  @Expose()
  stringValues: StringValueResponseDto[];

  @Type(() => NumberValueResponseDto)
  @Transform(({ value }) => (Array.isArray(value) && value.length === 0 ? undefined : value), { toPlainOnly: true })
  @ApiProperty({ type: [NumberValueResponseDto], description: 'Number typed values for this entry' })
  @Expose()
  numberValues: NumberValueResponseDto[];

  @Type(() => BooleanValueResponseDto)
  @Transform(({ value }) => (Array.isArray(value) && value.length === 0 ? undefined : value), { toPlainOnly: true })
  @ApiProperty({ type: [BooleanValueResponseDto], description: 'Boolean typed values for this entry' })
  @Expose()
  booleanValues: BooleanValueResponseDto[];

  @Type(() => DateValueResponseDto)
  @Transform(({ value }) => (Array.isArray(value) && value.length === 0 ? undefined : value), { toPlainOnly: true })
  @ApiProperty({ type: [DateValueResponseDto], description: 'Date typed values for this entry' })
  @Expose()
  dateValues: DateValueResponseDto[];

  @Type(() => TimestampValueResponseDto)
  @Transform(({ value }) => (Array.isArray(value) && value.length === 0 ? undefined : value), { toPlainOnly: true })
  @ApiProperty({ type: [TimestampValueResponseDto], description: 'Timestamp typed values for this entry' })
  @Expose()
  timestampValues: TimestampValueResponseDto[];

  @Type(() => LongStringValueResponseDto)
  @Transform(({ value }) => (Array.isArray(value) && value.length === 0 ? undefined : value), { toPlainOnly: true })
  @ApiProperty({ type: [LongStringValueResponseDto], description: 'Long string typed values for this entry' })
  @Expose()
  longStringValues: LongStringValueResponseDto[];

  static serializerOptions: ClassSerializerContextOptions = { strategy: 'excludeAll', type: JournalEntryResponseDto };
}
