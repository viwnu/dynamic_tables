import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateJournalEntryDto } from './dto/create-journal_entry.dto';
import { JournalEntryBuilderService } from './journal_entry_builder.service';
import { JournalEntry } from 'src/db/entities/journal_entries';

const journalEntryRelations = [
  'journalType',
  'journalType.journalFields',
  'stringValues',
  'numberValues',
  'booleanValues',
  'dateValues',
  'timestampValues',
  'longStringValues',
];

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

    // Strip empty relation arrays from the result to avoid including them
    const sanitizedEntries = entries.map((entry) => {
      const {
        stringValues,
        numberValues,
        booleanValues,
        dateValues,
        timestampValues,
        longStringValues,
        journalType,
        ...rest
      } = entry as any;

      const out: any = { ...rest };

      // Keep relation arrays only if they have values
      if (Array.isArray(stringValues) && stringValues.length) out.stringValues = stringValues;
      if (Array.isArray(numberValues) && numberValues.length) out.numberValues = numberValues;
      if (Array.isArray(booleanValues) && booleanValues.length) out.booleanValues = booleanValues;
      if (Array.isArray(dateValues) && dateValues.length) out.dateValues = dateValues;
      if (Array.isArray(timestampValues) && timestampValues.length) out.timestampValues = timestampValues;
      if (Array.isArray(longStringValues) && longStringValues.length) out.longStringValues = longStringValues;

      // Handle nested journalType.journalFields: include only when non-empty
      if (journalType) {
        const jt: any = { ...journalType };
        if (Array.isArray(jt.journalFields) && jt.journalFields.length === 0) {
          delete jt.journalFields;
        }
        out.journalType = jt;
      }

      return out;
    });

    return { entries: sanitizedEntries as any, count };
  }

  async findOne(id: number): Promise<JournalEntry | null> {
    return this.journalEntryRepository.findOne({ where: { id }, relations: journalEntryRelations });
  }

  update(id: number) {
    return `This action updates a #${id} journalEntry`;
  }

  remove(id: number) {
    return `This action removes a #${id} journalEntry`;
  }
}
