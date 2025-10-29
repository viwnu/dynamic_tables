import { Entity, Column, ManyToOne, PrimaryColumn } from 'typeorm';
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

  @ManyToOne(() => JournalEntry)
  journalEntry: JournalEntry;

  @ManyToOne(() => JournalField)
  journalField: JournalField;
}
