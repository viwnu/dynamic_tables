import { Entity, Column, ManyToOne, PrimaryColumn, DeleteDateColumn } from 'typeorm';
import { JournalEntry } from './journal_entries';
import { JournalField } from './journal_fields';

@Entity('journal_boolean_values')
export class JournalBooleanValue {
  @PrimaryColumn()
  journalEntryId: number;

  @PrimaryColumn()
  journalFieldId: number;

  @Column({ type: 'boolean', nullable: false })
  value: boolean;

  @DeleteDateColumn()
  deletedAt: Date | null;

  @ManyToOne(() => JournalEntry, (entry) => entry.booleanValues, { onDelete: 'CASCADE' })
  journalEntry: JournalEntry;

  @ManyToOne(() => JournalField, { onDelete: 'CASCADE' })
  journalField: JournalField;
}
