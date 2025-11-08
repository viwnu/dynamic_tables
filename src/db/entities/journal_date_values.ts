import { Entity, Column, ManyToOne, PrimaryColumn, DeleteDateColumn } from 'typeorm';
import { JournalEntry } from './journal_entries';
import { JournalField } from './journal_fields';

@Entity('journal_date_values')
export class JournalDateValue {
  @PrimaryColumn()
  journalEntryId: number;

  @PrimaryColumn()
  journalFieldId: number;

  @Column({ type: 'date', nullable: false })
  value: Date;

  @DeleteDateColumn()
  deletedAt: Date | null;

  @ManyToOne(() => JournalEntry, (entry) => entry.dateValues, { onDelete: 'CASCADE' })
  journalEntry: JournalEntry;

  @ManyToOne(() => JournalField, { onDelete: 'CASCADE' })
  journalField: JournalField;
}
