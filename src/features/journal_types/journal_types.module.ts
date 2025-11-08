import { Module } from '@nestjs/common';
import { JournalTypesService } from './journal_types.service';
import { JournalTypesController } from './journal_types.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JournalField } from 'src/db/entities/journal_fields';
import { JournalType } from 'src/db/entities/journal_types';

@Module({
  imports: [TypeOrmModule.forFeature([JournalType, JournalField])],
  controllers: [JournalTypesController],
  providers: [JournalTypesService],
})
export class JournalTypesModule {}
