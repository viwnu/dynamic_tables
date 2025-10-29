import { JournalField } from 'src/db/entities/journal_fields';
import { JournalType } from 'src/db/entities/journal_types';

export class JournalTypeFindAllResponseDTO {
  data: (JournalType & { journalFields: JournalField[] })[];
}
