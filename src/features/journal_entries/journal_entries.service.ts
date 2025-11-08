import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { JournalEntryBuilderService } from './journal_entry_builder.service';
import { JournalEntry } from 'src/db/entities/journal_entries';
import { journalEntryRelations } from './const';
import { CreateJournalEntryDto, UpdateJournalEntryDto } from './dto/input';

export type JournalEntriesFindAllOptions = {
  journalTypeId: number;
  limit?: number;
  page?: number;
};

@Injectable()
export class JournalEntriesService {
  constructor(
    @InjectRepository(JournalEntry)
    private readonly journalEntryRepository: Repository<JournalEntry>,

    private readonly entryBuilder: JournalEntryBuilderService,
  ) {}

  async create({ fields, journalType }: CreateJournalEntryDto) {
    const entry = await this.entryBuilder.buildEntry(journalType, fields);
    const saved = await this.journalEntryRepository.save(entry);
    return await this.journalEntryRepository.findOne({ where: { id: saved.id }, relations: ['journalType'] });
  }

  async findAll({ journalTypeId, limit = 10, page = 0 }: JournalEntriesFindAllOptions) {
    const [entries, count] = await this.journalEntryRepository.findAndCount({
      where: { journalType: { id: journalTypeId } },
      relations: journalEntryRelations,
      order: { createdAt: 'DESC' },
      skip: page * limit,
      take: limit,
    });

    return { entries, count };
  }

  async findOne(id: number): Promise<JournalEntry | null> {
    return this.journalEntryRepository.findOne({ where: { id }, relations: journalEntryRelations });
  }

  async update(journalEntryId: number, { journalType, fields }: UpdateJournalEntryDto) {
    this.entryBuilder.updateFields(journalEntryId, journalType.id, fields);
  }

  async remove(journalEntryId: number) {
    const entry = await this.journalEntryRepository.findOne({
      where: { id: journalEntryId },
      relations: journalEntryRelations,
    });

    if (!entry) {
      throw new NotFoundException(`Journal entry ${journalEntryId} not found`);
    }

    await this.journalEntryRepository.softRemove(entry);

    return { id: journalEntryId };
  }
}
