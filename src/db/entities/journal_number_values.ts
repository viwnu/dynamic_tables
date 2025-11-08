import { Entity, Column, ManyToOne, PrimaryColumn, DeleteDateColumn } from 'typeorm';
import { JournalEntry } from './journal_entries';
import { JournalField } from './journal_fields';

@Entity('journal_number_values')
export class JournalNumberValue {
  @PrimaryColumn()
  journalEntryId: number;

  @PrimaryColumn()
  journalFieldId: number;

  @Column({ type: 'numeric', nullable: false })
  value: number;

  @DeleteDateColumn()
  deletedAt: Date | null;

  @ManyToOne(() => JournalEntry, (entry) => entry.numberValues, { onDelete: 'CASCADE' })
  journalEntry: JournalEntry;

  @ManyToOne(() => JournalField, { onDelete: 'CASCADE' })
  journalField: JournalField;
}
