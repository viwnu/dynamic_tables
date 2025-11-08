import { plainToInstance } from 'class-transformer';
import { ValidationArguments, ValidatorConstraint, ValidatorConstraintInterface, validateSync } from 'class-validator';
import { CreateJournalEntryDto, JournalEntryFieldInput } from '../dto/input';
import { IncomingFieldPayload, normalizeEntryFields } from '../utils';

@ValidatorConstraint({ name: 'FieldsValidator', async: false })
export class FieldsValidator implements ValidatorConstraintInterface {
  private lastError?: string;

  validate(value: IncomingFieldPayload[], args: ValidationArguments): boolean {
    this.lastError = undefined;
    const dto = args.object as CreateJournalEntryDto;
    const journalType = dto?.journalType;

    if (!journalType) {
      this.lastError = 'journalType must be resolved before validating fields';
      return false;
    }

    const normalized = normalizeEntryFields(journalType, value ?? [], { checkRequired: true });
    dto.fields = normalized;

    const errors = normalized
      .map((field) => plainToInstance(JournalEntryFieldInput, field))
      .flatMap((instance) => validateSync(instance, { whitelist: true }));

    if (errors.length) {
      this.lastError =
        errors
          .map((error) => Object.values(error.constraints ?? {}))
          .flat()
          .find(Boolean) ?? 'Invalid field payload';
      return false;
    }

    return true;
  }

  defaultMessage(): string {
    return this.lastError ?? 'Invalid field payload';
  }
}
