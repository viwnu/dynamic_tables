import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsDefined, IsNumber, IsOptional, Min } from 'class-validator';

export class FindJournalEntriesDto {
  @ApiProperty({
    type: 'number',
    description: 'A limit of articles per page (default 10)',
    required: false,
  })
  @IsOptional()
  @IsNumber()
  @Min(0)
  @Type(() => Number)
  limit: number;

  @ApiProperty({
    type: 'number',
    description: 'A number of page (default 0)',
    required: false,
  })
  @IsOptional()
  @IsNumber()
  @Min(0)
  @Type(() => Number)
  page: number;

  @ApiProperty({
    type: 'number',
    description: 'Id of an journal',
  })
  @IsDefined()
  @IsNumber()
  @Type(() => Number)
  journalTypeId: number;
}
