import { Test, TestingModule } from '@nestjs/testing';
import { JournalTypesService } from './journal_types.service';

describe('JournalTypesService', () => {
  let service: JournalTypesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [JournalTypesService],
    }).compile();

    service = module.get<JournalTypesService>(JournalTypesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
