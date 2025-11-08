import { Injectable, ExecutionContext } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { JournalType } from 'src/db/entities/journal_types';
import { BaseJournalTypeGuard } from './base-journal-type.guard';

@Injectable()
export class JournalTypeGuard extends BaseJournalTypeGuard {
  constructor(
    @InjectRepository(JournalType)
    journalTypeRepository: Repository<JournalType>,
    // Add your own injectable dependencies here in the future
  ) {
    super(journalTypeRepository);
  }

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const req = context.switchToHttp().getRequest();

    const journalType = await this.resolveJournalType(context, { withFields: true });

    // Ensure body.fields exists and is an array
    if (!req.body) req.body = {};
    if (!Array.isArray(req.body.fields)) req.body.fields = [];

    const incoming: any[] = Array.isArray(req.body.fields) ? req.body.fields : [];
    const normalized: any[] = [];

    for (const { id, ...meta } of journalType.journalFields) {
      const provided = incoming.find((x) => x && Number(x.journalFieldId) === id);

      if (provided) {
        normalized.push({ ...provided, ...meta });
        continue;
      }

      if (meta.isRequired) {
        normalized.push({
          journalFieldId: id,
          value: undefined,
          ...meta,
        });
      }
    }

    req.body.fields = normalized;

    return true;
  }
}
