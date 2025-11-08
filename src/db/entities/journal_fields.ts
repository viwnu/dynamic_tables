import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { JournalType } from './journal_types';
import { FIELD_TYPE } from 'src/types/field.type';

@Entity('journal_fields')
export class JournalField {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => JournalType)
  @JoinColumn({ name: 'journal_type_id' })
  journalType: JournalType;

  @Column({ type: 'text', nullable: false })
  fieldName: string;

  @Column({
    type: 'text',
    nullable: false,
    enum: FIELD_TYPE,
  })
  fieldType: FIELD_TYPE;

  @Column({ type: 'boolean', nullable: false, default: false })
  isRequired: boolean;

  @Column({ type: 'text', nullable: true })
  description: string;
}
