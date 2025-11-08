import { Controller, Get, Post, Body, Param, Delete, UseGuards, Query, Patch } from '@nestjs/common';
import { ApiDoc } from '@app/api-doc';
import { ApiDocExceptions } from '@app/api-doc/responses';
import { JournalEntriesService } from './journal_entries.service';
import { JournalTypeGuard, JournalEntryGuard } from './guards';
import { JournalEntry } from 'src/db/entities/journal_entries';
import { SerializeView } from '@app/serializer';
import { CreateJournalEntryDto, FindJournalEntriesDto, UpdateJournalEntryDto } from './dto/input';
import { IdResponseDto, JournalEntriesFindAllResponseDTO, JournalEntryResponseDto } from './dto/view';
import { ApiTags } from '@nestjs/swagger';

@ApiTags('Journal Entries')
@Controller('journal-entries')
export class JournalEntriesController {
  constructor(private readonly journalEntriesService: JournalEntriesService) {}

  @ApiDoc({
    title: { summary: 'Create Journal Entry' },
    responses: [{ status: 201, description: 'Journal entry created successfully' }, ApiDocExceptions.badRequest],
  })
  @UseGuards(JournalTypeGuard)
  @Post()
  async create(@Body() createJournalEntryDto: CreateJournalEntryDto) {
    return await this.journalEntriesService.create(createJournalEntryDto);
  }

  @Get()
  @ApiDoc({
    title: { summary: 'List Journal Entries' },
    queries: [
      { name: 'journalTypeId', description: 'Get all entries by type id', schema: { type: 'number' } },
      { name: 'limit', description: 'Page size', type: 'number', required: false },
      { name: 'page', description: 'Page number (0-based)', type: 'number', required: false },
    ],
    responses: [
      { status: 200, description: 'Journal entries list', type: JournalEntriesFindAllResponseDTO },
      ApiDocExceptions.badRequest,
    ],
  })
  @SerializeView(JournalEntriesFindAllResponseDTO)
  async findAll(@Query() dto: FindJournalEntriesDto): Promise<{ entries: JournalEntry[]; count: number }> {
    return await this.journalEntriesService.findAll(dto);
  }

  @ApiDoc({
    title: { summary: 'Get Journal Entry' },
    responses: [
      { status: 200, description: 'Journal entry details', type: JournalEntryResponseDto },
      ApiDocExceptions.badRequest,
      ApiDocExceptions.notFound,
    ],
  })
  @SerializeView(JournalEntryResponseDto)
  @Get(':journalEntryId')
  findOne(@Param('journalEntryId') journalEntryId: string) {
    return this.journalEntriesService.findOne(+journalEntryId);
  }

  @ApiDoc({
    title: { summary: 'Update Journal Entry' },
    responses: [{ status: 200, description: 'Journal entry updated' }, ApiDocExceptions.badRequest, ApiDocExceptions.notFound],
  })
  @UseGuards(JournalEntryGuard)
  @Patch(':journalEntryId')
  update(@Param('journalEntryId') journalEntryId: string, @Body() updateJournalEntryDto: UpdateJournalEntryDto) {
    return this.journalEntriesService.update(+journalEntryId, updateJournalEntryDto);
  }

  @ApiDoc({
    title: { summary: 'Delete Journal Entry' },
    responses: [
      { status: 200, description: 'Journal entry deleted', type: IdResponseDto },
      ApiDocExceptions.badRequest,
      ApiDocExceptions.notFound,
    ],
  })
  @Delete(':journalEntryId')
  async remove(@Param('journalEntryId') journalEntryId: string): Promise<IdResponseDto> {
    return await this.journalEntriesService.remove(+journalEntryId);
  }
}
