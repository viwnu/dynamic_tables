import { BadRequestException, CanActivate, ExecutionContext, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { JournalType } from 'src/db/entities/journal_types';

type ResolveOptions = {
  withFields?: boolean;
};

@Injectable()
export abstract class BaseJournalTypeGuard implements CanActivate {
  constructor(
    @InjectRepository(JournalType)
    protected readonly journalTypeRepository: Repository<JournalType>,
  ) {}

  // Implement in subclasses using resolveJournalType
  abstract canActivate(context: ExecutionContext): Promise<boolean>;

  protected async resolveJournalType(context: ExecutionContext, options: ResolveOptions = {}): Promise<JournalType> {
    const req = context.switchToHttp().getRequest();

    const rawId = req?.query?.journalTypeId ?? req?.body?.journalTypeId;
    const journalTypeId = rawId !== undefined ? Number(rawId) : undefined;

    if (!journalTypeId || Number.isNaN(journalTypeId)) {
      throw new BadRequestException('journalTypeId is required (query or body)');
    }

    const relations = options.withFields ? ['journalFields'] : [];
    const journalType = await this.journalTypeRepository.findOne({
      where: { id: journalTypeId, deletedAt: null },
      relations,
    });

    if (!journalType) {
      throw new NotFoundException(`JournalType with id ${journalTypeId} not found`);
    }

    if (!req.body) req.body = {};
    req.body.journalType = journalType;

    return journalType;
  }
}

