import { Entity, Column, ManyToOne, PrimaryColumn } from 'typeorm';
import { JournalEntry } from './journal_entries';
import { JournalField } from './journal_fields';

@Entity('journal_long_string_values')
export class JournalLongStringValue {
  @PrimaryColumn()
  journalEntryId: number;

  @PrimaryColumn()
  journalFieldId: number;

  @Column({ type: 'text', nullable: false })
  value: string;

  @ManyToOne(() => JournalEntry)
  journalEntry: JournalEntry;

  @ManyToOne(() => JournalField)
  journalField: JournalField;
}
