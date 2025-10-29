import { Entity, Column, ManyToOne, PrimaryColumn } from 'typeorm';
import { JournalField } from './journal_fields';
import { JournalType } from './journal_types';

@Entity('journal_enum_values')
export class JournalEnumValue {
  @PrimaryColumn()
  journalTypeId: number;

  @PrimaryColumn()
  journalFieldId: number;

  @Column({ type: 'text', nullable: false })
  value: string;

  @ManyToOne(() => JournalType)
  journalType: JournalType;

  @ManyToOne(() => JournalField)
  journalField: JournalField;
}
