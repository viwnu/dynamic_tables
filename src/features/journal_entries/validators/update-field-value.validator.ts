import { ValidatorConstraint, ValidationArguments } from 'class-validator';
import { FieldValueValidator, typeValidators } from '.';

@ValidatorConstraint({ name: 'UpdateFieldValueValidator', async: false })
export class UpdateFieldValueValidator extends FieldValueValidator {
  validate(value: any, args: ValidationArguments) {
    const { fieldType, deleteField, isRequired } = args.object as any;
    if (deleteField && isRequired) return false;
    if (deleteField) return true;
    return typeValidators[fieldType](value);
  }

  defaultMessage(args: ValidationArguments) {
    const obj: any = args.object as any;
    if (obj.isRequired && obj.deleteField) return `Value can\`t be deleted is required for filedId: ${obj.journalFieldId}`;
    return `Invalid value for filedId: ${obj.journalFieldId}`;
  }
}
