import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { JournalEntry } from 'src/db/entities/journal_entries';
import { JournalType } from 'src/db/entities/journal_types';
import { JournalStringValue } from 'src/db/entities/journal_string_values';
import { JournalNumberValue } from 'src/db/entities/journal_number_values';
import { JournalBooleanValue } from 'src/db/entities/journal_boolean_values';
import { JournalDateValue } from 'src/db/entities/journal_date_values';
import { JournalTimestampValue } from 'src/db/entities/journal_timestamp_values';
import { JournalLongStringValue } from 'src/db/entities/journal_long_string_values';
import { JournalEnumValue } from 'src/db/entities/journal_enum_values';
import { JournalEntryFieldInput, UpdateJournalEntryFieldInput } from './dto/input';
import { FIELD_TYPE } from 'src/types/field.type';
import { FieldTypeToEntryCollMap } from './const';

export type JournalValue =
  | JournalStringValue
  | JournalLongStringValue
  | JournalNumberValue
  | JournalBooleanValue
  | JournalDateValue
  | JournalTimestampValue
  | JournalEnumValue;

@Injectable()
export class JournalEntryBuilderService {
  constructor(
    @InjectRepository(JournalEntry)
    private readonly journalEntryRepository: Repository<JournalEntry>,

    @InjectRepository(JournalStringValue)
    private readonly journalStringValueRepository: Repository<JournalStringValue>,

    @InjectRepository(JournalNumberValue)
    private readonly journalNumberValueRepository: Repository<JournalNumberValue>,

    @InjectRepository(JournalBooleanValue)
    private readonly journalBooleanValueRepository: Repository<JournalBooleanValue>,

    @InjectRepository(JournalDateValue)
    private readonly journalDateValueRepository: Repository<JournalDateValue>,

    @InjectRepository(JournalTimestampValue)
    private readonly journalTimestampValueRepository: Repository<JournalTimestampValue>,

    @InjectRepository(JournalLongStringValue)
    private readonly journalLongStringValueRepository: Repository<JournalLongStringValue>,

    @InjectRepository(JournalEnumValue)
    private readonly journalEnumValueRepository: Repository<JournalEnumValue>,
  ) {
    this.valueRepos = {
      [FIELD_TYPE.STRING]: this.journalStringValueRepository,
      [FIELD_TYPE.LONG_STRING]: this.journalLongStringValueRepository,
      [FIELD_TYPE.NUMBER]: this.journalNumberValueRepository,
      [FIELD_TYPE.BOOLEAN]: this.journalBooleanValueRepository,
      [FIELD_TYPE.DATE]: this.journalDateValueRepository,
      [FIELD_TYPE.TIMESTAMP]: this.journalTimestampValueRepository,
      [FIELD_TYPE.ENUM]: this.journalStringValueRepository,
    } as const;
  }
  private readonly valueRepos: Record<FIELD_TYPE, Repository<any>>;

  async buildEntry(journalType: JournalType, fields: JournalEntryFieldInput[]): Promise<JournalEntry> {
    const values = {};
    for (const { fieldType, value, journalFieldId } of fields) {
      if (fieldType === FIELD_TYPE.ENUM && !!value) {
        await this.checkEnumValue(journalType.id, journalFieldId, value);
      }
      const collName = FieldTypeToEntryCollMap[fieldType];
      const valueEntity = this.valueRepos[fieldType].create({ journalFieldId, value });
      values[collName] = values[collName] ? [...values[collName], valueEntity] : [valueEntity];
    }

    return this.journalEntryRepository.create({ journalType, ...values });
  }

  async updateFields(journalEntryId: number, journalTypeId: number, fields: UpdateJournalEntryFieldInput[]): Promise<void> {
    for (const { fieldType, journalFieldId, value, deleteField } of fields) {
      const repo = this.valueRepos[fieldType];

      if (deleteField) {
        await repo.delete({ journalEntryId, journalFieldId });
        continue;
      }

      if (value === null || value === undefined) continue;

      if (fieldType === FIELD_TYPE.ENUM) {
        await this.checkEnumValue(journalTypeId, journalFieldId, value);
      }

      const existing = await repo.findOne({ where: { journalEntryId, journalFieldId } });
      if (existing) {
        await repo.update({ journalEntryId, journalFieldId }, { value });
        continue;
      }
      const entity = repo.create({ journalEntryId, journalFieldId, value });
      await repo.save(entity);
    }
  }

  private async checkEnumValue(journalTypeId: number, journalFieldId: number, value: any): Promise<void> {
    const enumExists = await this.journalEnumValueRepository.exists({
      where: { journalTypeId, journalFieldId, value: String(value) },
    });
    if (!enumExists) {
      throw new BadRequestException(`Invalid enum value for field id ${journalFieldId}`);
    }
  }
}
