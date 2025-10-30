import { PartialType } from '@nestjs/swagger';
import { CreateJournalTypeDto } from './create-journal_type.dto';

export class UpdateJournalTypeDto extends PartialType(CreateJournalTypeDto) {}
