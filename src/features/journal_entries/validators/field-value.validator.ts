import { ValidatorConstraint, ValidatorConstraintInterface, ValidationArguments } from 'class-validator';
import { FIELD_TYPE } from 'src/types/field.type';

export const typeValidators = {
  [FIELD_TYPE.NUMBER]: (value: number) => typeof value === 'number' && !Number.isNaN(value),
  [FIELD_TYPE.STRING]: (value: string) => typeof value === 'string',
  [FIELD_TYPE.LONG_STRING]: (value: string) => typeof value === 'string',
  [FIELD_TYPE.ENUM]: (value: string) => typeof value === 'string',
  [FIELD_TYPE.BOOLEAN]: (value: boolean) => typeof value === 'boolean',
  [FIELD_TYPE.DATE]: (value: string) => typeof value === 'string' && !Number.isNaN(Date.parse(value)),
  [FIELD_TYPE.TIMESTAMP]: (value: string) => typeof value === 'string' && !Number.isNaN(Date.parse(value)),
};

@ValidatorConstraint({ name: 'FieldValueValidator', async: false })
export class FieldValueValidator implements ValidatorConstraintInterface {
  validate(value: any, args: ValidationArguments) {
    const { fieldType, isRequired } = args.object as any;
    if (isRequired && !value) return false;
    return typeValidators[fieldType](value);
  }

  defaultMessage(args: ValidationArguments) {
    const obj: any = args.object as any;
    if (obj.isRequired && !obj.value) return `Value is required for filedId: ${obj.journalFieldId}`;
    return `Invalid value for filedId: ${obj.journalFieldId}`;
  }
}
