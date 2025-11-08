import { Entity, Column, ManyToOne, PrimaryColumn, DeleteDateColumn } from 'typeorm';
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

  @DeleteDateColumn()
  deletedAt: Date | null;

  @ManyToOne(() => JournalEntry, (entry) => entry.timestampValues, { onDelete: 'CASCADE' })
  journalEntry: JournalEntry;

  @ManyToOne(() => JournalField, { onDelete: 'CASCADE' })
  journalField: JournalField;
}
