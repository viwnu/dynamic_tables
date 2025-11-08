import { Entity, Column, ManyToOne, PrimaryColumn, DeleteDateColumn } from 'typeorm';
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

  @DeleteDateColumn()
  deletedAt: Date | null;

  @ManyToOne(() => JournalEntry, (entry) => entry.longStringValues, { onDelete: 'CASCADE' })
  journalEntry: JournalEntry;

  @ManyToOne(() => JournalField, { onDelete: 'CASCADE' })
  journalField: JournalField;
}
