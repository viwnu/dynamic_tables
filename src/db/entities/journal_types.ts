import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('journal_types')
export class JournalType {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'text', nullable: false })
  name: string;

  @Column({ type: 'text', nullable: true })
  description: string;
}
