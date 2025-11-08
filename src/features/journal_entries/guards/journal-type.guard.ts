import { Injectable, BadRequestException, NotFoundException, CanActivate, ExecutionContext } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { JournalType } from 'src/db/entities/journal_types';
import { Request } from 'express';

@Injectable()
export class JournalTypeGuard implements CanActivate {
  constructor(
    @InjectRepository(JournalType)
    private readonly repo: Repository<JournalType>,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const req = context.switchToHttp().getRequest();
    req.body.journalType = await this.getJournalType(req);

    return true;
  }

  async getJournalType(req: Request): Promise<JournalType> {
    const rawId = req.query?.journalTypeId ?? req.body?.journalTypeId;
    const journalTypeId = rawId !== undefined ? Number(rawId) : undefined;

    if (!journalTypeId || Number.isNaN(journalTypeId)) {
      throw new BadRequestException('journalTypeId is required (query or body)');
    }

    const journalType = await this.repo.findOne({
      where: { id: journalTypeId, deletedAt: null },
      relations: ['journalFields'],
    });

    if (!journalType) {
      throw new NotFoundException(`JournalType with id ${journalTypeId} not found`);
    }

    return journalType;
  }
}
