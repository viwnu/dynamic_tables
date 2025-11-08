import { Module } from '@nestjs/common';
import { JournalEntriesService } from './journal_entries.service';
import { JournalEntriesController } from './journal_entries.controller';
import { JournalEntryBuilderService } from './journal_entry_builder.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JournalType } from 'src/db/entities/journal_types';
import { JournalEntry } from 'src/db/entities/journal_entries';
import { JournalBooleanValue } from 'src/db/entities/journal_boolean_values';
import { JournalDateValue } from 'src/db/entities/journal_date_values';
import { JournalEnumValue } from 'src/db/entities/journal_enum_values';
import { JournalLongStringValue } from 'src/db/entities/journal_long_string_values';
import { JournalNumberValue } from 'src/db/entities/journal_number_values';
import { JournalStringValue } from 'src/db/entities/journal_string_values';
import { JournalTimestampValue } from 'src/db/entities/journal_timestamp_values';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      JournalType,
      JournalEntry,
      JournalStringValue,
      JournalNumberValue,
      JournalBooleanValue,
      JournalDateValue,
      JournalTimestampValue,
      JournalLongStringValue,
      JournalEnumValue,
    ]),
  ],
  controllers: [JournalEntriesController],
  providers: [JournalEntriesService, JournalEntryBuilderService],
})
export class JournalEntriesModule {}
