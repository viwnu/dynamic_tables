import { Entity, Column, ManyToOne, PrimaryColumn } from 'typeorm';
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

  @ManyToOne(() => JournalEntry)
  journalEntry: JournalEntry;

  @ManyToOne(() => JournalField)
  journalField: JournalField;
}
