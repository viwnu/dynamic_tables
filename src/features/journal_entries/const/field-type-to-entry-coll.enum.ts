import { FIELD_TYPE } from 'src/types';

export enum FieldTypeToEntryColl {
  NUMBER = 'numberValues',
  STRING = 'stringValues',
  LONG_STRING = 'longStringValues',
  BOOLEAN = 'booleanValues',
  DATE = 'dateValues',
  TIMESTAMP = 'timestampValues',
}

export const FieldTypeToEntryCollMap: Record<string, FieldTypeToEntryColl> = {
  [FIELD_TYPE.NUMBER]: FieldTypeToEntryColl.NUMBER,
  [FIELD_TYPE.STRING]: FieldTypeToEntryColl.STRING,
  [FIELD_TYPE.LONG_STRING]: FieldTypeToEntryColl.LONG_STRING,
  [FIELD_TYPE.BOOLEAN]: FieldTypeToEntryColl.BOOLEAN,
  [FIELD_TYPE.DATE]: FieldTypeToEntryColl.DATE,
  [FIELD_TYPE.TIMESTAMP]: FieldTypeToEntryColl.TIMESTAMP,
  [FIELD_TYPE.ENUM]: FieldTypeToEntryColl.STRING, // enums are stored in string values table
};
export default FieldTypeToEntryCollMap;
