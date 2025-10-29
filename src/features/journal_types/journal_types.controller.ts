import { Controller, Get, Post, Body, Patch, Param, Delete, Query } from '@nestjs/common';
import { ApiDoc } from '@app/api-doc';
import { ApiDocExceptions } from '@app/api-doc/responses';
import { JournalTypesService } from './journal_types.service';
import { CreateJournalTypeDto, FindJournalTypesDto, JournalTypeFindAllResponseDTO, UpdateJournalTypeDto } from './dto';

@Controller('journal-types')
export class JournalTypesController {
  constructor(private readonly journalTypeService: JournalTypesService) {}

  // ✅ Создать тип журнала
  @ApiDoc({
    title: { summary: 'Create Journal Type' },
    responses: [{ status: 201, description: 'Journal type created successfully' }, ApiDocExceptions.badRequest],
  })
  @Post()
  async create(@Body() createJournalTypeDto: CreateJournalTypeDto): Promise<void> {
    await this.journalTypeService.create(
      createJournalTypeDto.name,
      createJournalTypeDto.description,
      createJournalTypeDto.fields,
    );
  }

  // ✅ Получить все типы журналов
  @ApiDoc({
    title: { summary: 'Get All Journal Types' },
    responses: [
      { status: 200, description: 'List of journal types', type: JournalTypeFindAllResponseDTO },
      ApiDocExceptions.notFound,
    ],
  })
  @Get()
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  async findAll(@Query() dto: FindJournalTypesDto): Promise<JournalTypeFindAllResponseDTO> {
    const data = await this.journalTypeService.findAll();
    return { data };
  }

  // ✅ Получить один тип журнала по ID
  @ApiDoc({
    title: { summary: 'Get Journal Type by ID' },
    responses: [{ status: 200, description: 'Journal type details' }, ApiDocExceptions.notFound],
  })
  @Get(':id')
  async findOne(@Param('id') id: number): Promise<JournalTypeFindAllResponseDTO['data'][0]> {
    return await this.journalTypeService.findOne(id);
  }

  // ✅ Обновить тип журнала
  @ApiDoc({
    title: { summary: 'Update Journal Type' },
    responses: [
      { status: 200, description: 'Journal type updated successfully' },
      ApiDocExceptions.badRequest,
      ApiDocExceptions.notFound,
    ],
  })
  @Patch(':id')
  async update(
    @Param('id') id: number,
    @Body() updateJournalTypeDto: UpdateJournalTypeDto,
  ): Promise<JournalTypeFindAllResponseDTO['data'][0]> {
    return await this.journalTypeService.update(
      id,
      updateJournalTypeDto.name,
      updateJournalTypeDto.description,
      updateJournalTypeDto.fields,
    );
  }

  // ✅ Удалить тип журнала (soft delete)
  @ApiDoc({
    title: { summary: 'Delete Journal Type' },
    responses: [{ status: 200, description: 'Journal type deleted successfully' }, ApiDocExceptions.notFound],
  })
  @Delete(':id')
  async delete(@Param('id') id: number): Promise<void> {
    await this.journalTypeService.delete(id);
  }
}
