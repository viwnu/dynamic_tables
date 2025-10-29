import { UserIdentityEntity } from '@app/auth/db';
import { ArticleEntity } from './articles';
import { ManagerEntity } from './managers';
import { JournalType } from './journal_types';
import { JournalEntry } from './journal_entries';
import { JournalField } from './journal_fields';
import { JournalBooleanValue } from './journal_boolean_values';
import { JournalDateValue } from './journal_date_values';
import { JournalEnumValue } from './journal_enum_values';
import { JournalLongStringValue } from './journal_long_string_values';
import { JournalNumberValue } from './journal_number_values';
import { JournalStringValue } from './journal_string_values';
import { JournalTimestampValue } from './journal_timestamp_values';

export * from './articles';
export * from './managers';

export const ENTITIES = [
  UserIdentityEntity,
  ArticleEntity,
  ManagerEntity,
  JournalType,
  JournalEntry,
  JournalField,
  JournalBooleanValue,
  JournalDateValue,
  JournalEnumValue,
  JournalLongStringValue,
  JournalNumberValue,
  JournalStringValue,
  JournalTimestampValue,
];
