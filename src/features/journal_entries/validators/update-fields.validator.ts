import { plainToInstance } from 'class-transformer';
import { ValidationArguments, ValidatorConstraint, ValidatorConstraintInterface, validateSync } from 'class-validator';
import { UpdateJournalEntryDto, UpdateJournalEntryFieldInput } from '../dto/input';
import { IncomingFieldPayload, normalizeEntryFields } from '../utils';

@ValidatorConstraint({ name: 'UpdateFieldsValidator', async: false })
export class UpdateFieldsValidator implements ValidatorConstraintInterface {
  private lastError?: string;

  validate(value: IncomingFieldPayload[], args: ValidationArguments): boolean {
    this.lastError = undefined;
    const dto = args.object as UpdateJournalEntryDto;
    const journalType = dto?.journalType;

    if (!journalType) {
      this.lastError = 'journalType must be resolved before validating fields';
      return false;
    }

    try {
      const normalized = normalizeEntryFields(journalType, value ?? [], { checkRequired: false });
      dto.fields = normalized as any;

      const errors = normalized
        .map((field) => plainToInstance(UpdateJournalEntryFieldInput, field))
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
    } catch (error: any) {
      this.lastError = error?.message ?? 'Invalid field payload';
      return false;
    }
  }

  defaultMessage(): string {
    return this.lastError ?? 'Invalid field payload';
  }
}
