import { Entity, PrimaryGeneratedColumn, Column, OneToMany, DeleteDateColumn } from 'typeorm';
import { JournalField } from './journal_fields';

@Entity('journal_types')
export class JournalType {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'text', nullable: false })
  name: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  @DeleteDateColumn()
  deletedAt: Date | null;

  @OneToMany(() => JournalField, (field) => field.journalType, {
    cascade: ['insert', 'update', 'remove'],
    eager: false, // не загружать по умолчанию — только при явном `relations`
  })
  journalFields: JournalField[];
}
