import { Injectable, BadRequestException, NotFoundException, CanActivate, ExecutionContext } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { JournalType } from 'src/db/entities/journal_types';
import { JournalEntry } from 'src/db/entities/journal_entries';
import { Request } from 'express';
import { journalEntryRelations } from '../const';

@Injectable()
export class JournalEntryGuard implements CanActivate {
  constructor(
    @InjectRepository(JournalEntry)
    private readonly repo: Repository<JournalEntry>,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const req = context.switchToHttp().getRequest();
    req.body.journalType = await this.getJournalType(req);

    return true;
  }

  async getJournalType(req: Request): Promise<JournalType> {
    const journalEntryId = +req.params?.journalEntryId;

    if (!journalEntryId || Number.isNaN(journalEntryId)) {
      throw new BadRequestException('id is required in params');
    }

    const journalEntry = await this.repo.findOne({ where: { id: journalEntryId }, relations: journalEntryRelations });
    if (!journalEntry) {
      throw new NotFoundException(`JournalEntry with id: ${journalEntryId} is not exists`);
    }
    req.body.journalEntry = journalEntry;
    return journalEntry.journalType;
  }
}
