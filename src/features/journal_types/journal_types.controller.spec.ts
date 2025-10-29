import { Test, TestingModule } from '@nestjs/testing';
import { JournalTypesController } from './journal_types.controller';
import { JournalTypesService } from './journal_types.service';

describe('JournalTypesController', () => {
  let controller: JournalTypesController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [JournalTypesController],
      providers: [JournalTypesService],
    }).compile();

    controller = module.get<JournalTypesController>(JournalTypesController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
