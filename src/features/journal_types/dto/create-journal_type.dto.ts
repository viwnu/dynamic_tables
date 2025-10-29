export interface JournalFieldInput {
  fieldName: string;
  fieldType: 'number' | 'string' | 'long_string' | 'boolean' | 'enum' | 'date' | 'timestamp';
  isRequired?: boolean;
  description?: string;
}

export class CreateJournalTypeDto {
  name: string;
  description?: string;
  fields: JournalFieldInput[];
}
