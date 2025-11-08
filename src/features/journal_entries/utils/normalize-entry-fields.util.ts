import { BadRequestException } from '@nestjs/common';
import { JournalType } from 'src/db/entities/journal_types';
import { JournalEntryFieldInput } from '../dto/input/journal-entry-field.input';

export type IncomingFieldPayload = Pick<JournalEntryFieldInput, 'journalFieldId' | 'value'>;

export const normalizeEntryFields = (
  journalType: JournalType,
  fields: IncomingFieldPayload[] = [],
  options: { checkRequired?: boolean } = {},
): JournalEntryFieldInput[] => {
  const { checkRequired = true } = options;

  const incomingMap = new Map<number, IncomingFieldPayload>();

  for (const field of Array.isArray(fields) ? fields : []) {
    if (!field) continue;

    const fieldId = Number(field.journalFieldId);
    if (Number.isNaN(fieldId)) continue;

    incomingMap.set(fieldId, field);
  }

  const normalized: JournalEntryFieldInput[] = [];

  for (const { id, ...meta } of journalType.journalFields ?? []) {
    const provided = incomingMap.get(id);

    if (provided) {
      normalized.push({
        ...provided,
        ...meta,
      });
      incomingMap.delete(id);
      continue;
    }

    if (checkRequired && meta.isRequired) {
      normalized.push({
        journalFieldId: id,
        value: undefined,
        ...meta,
      });
    }
  }

  if (incomingMap.size > 0) {
    const unknownIds = Array.from(incomingMap.keys());
    throw new BadRequestException(`Unknown journalFieldId(s): ${unknownIds.join(', ')}`);
  }

  return normalized;
};
