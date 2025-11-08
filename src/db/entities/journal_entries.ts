import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, DeleteDateColumn, OneToMany } from 'typeorm';
import { JournalType } from './journal_types';
import { JournalStringValue } from './journal_string_values';
import { JournalNumberValue } from './journal_number_values';
import { JournalBooleanValue } from './journal_boolean_values';
import { JournalDateValue } from './journal_date_values';
import { JournalTimestampValue } from './journal_timestamp_values';
import { JournalLongStringValue } from './journal_long_string_values';

@Entity('journal_entries')
export class JournalEntry {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => JournalType)
  @JoinColumn({ name: 'journal_type_id' })
  journalType: JournalType;

  @Column({ type: 'timestamp', nullable: false, default: () => 'CURRENT_TIMESTAMP' })
  createdAt: Date;

  @DeleteDateColumn()
  deletedAt: Date | null;

  @OneToMany(() => JournalStringValue, (v) => v.journalEntry, {
    cascade: ['insert', 'soft-remove'],
    eager: false,
    onDelete: 'CASCADE',
  })
  stringValues: JournalStringValue[];

  @OneToMany(() => JournalNumberValue, (v) => v.journalEntry, {
    cascade: ['insert', 'soft-remove'],
    eager: false,
    onDelete: 'CASCADE',
  })
  numberValues: JournalNumberValue[];

  @OneToMany(() => JournalBooleanValue, (v) => v.journalEntry, {
    cascade: ['insert', 'soft-remove'],
    eager: false,
    onDelete: 'CASCADE',
  })
  booleanValues: JournalBooleanValue[];

  @OneToMany(() => JournalDateValue, (v) => v.journalEntry, {
    cascade: ['insert', 'soft-remove'],
    eager: false,
    onDelete: 'CASCADE',
  })
  dateValues: JournalDateValue[];

  @OneToMany(() => JournalTimestampValue, (v) => v.journalEntry, {
    cascade: ['insert', 'soft-remove'],
    eager: false,
    onDelete: 'CASCADE',
  })
  timestampValues: JournalTimestampValue[];

  @OneToMany(() => JournalLongStringValue, (v) => v.journalEntry, {
    cascade: ['insert', 'soft-remove'],
    eager: false,
    onDelete: 'CASCADE',
  })
  longStringValues: JournalLongStringValue[];
}
