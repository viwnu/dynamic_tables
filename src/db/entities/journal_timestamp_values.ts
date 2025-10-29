import { Entity, Column, ManyToOne, PrimaryColumn } from 'typeorm';
import { JournalEntry } from './journal_entries';
import { JournalField } from './journal_fields';

@Entity('journal_timestamp_values')
export class JournalTimestampValue {
  @PrimaryColumn()
  journalEntryId: number;

  @PrimaryColumn()
  journalFieldId: number;

  @Column({ type: 'timestamp', nullable: false })
  value: Date;

  @ManyToOne(() => JournalEntry)
  journalEntry: JournalEntry;

  @ManyToOne(() => JournalField)
  journalField: JournalField;
}
