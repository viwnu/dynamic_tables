import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { JournalField } from 'src/db/entities/journal_fields';
import { JournalType } from 'src/db/entities/journal_types';
import { Not, Repository } from 'typeorm';

interface JournalFieldInput {
  fieldName: string;
  fieldType: 'number' | 'string' | 'long_string' | 'boolean' | 'enum' | 'date' | 'timestamp';
  isRequired?: boolean;
  description?: string;
}

@Injectable()
export class JournalTypesService {
  constructor(
    @InjectRepository(JournalType)
    private readonly journalTypeRepository: Repository<JournalType>,

    @InjectRepository(JournalField)
    private readonly journalFieldRepository: Repository<JournalField>,
  ) {}

  // ✅ Получить тип журнала + все его поля
  async findOne(id: number): Promise<JournalType & { journalFields: JournalField[] }> {
    const type = await this.journalTypeRepository.findOne({
      where: { id, deletedAt: null },
      relations: ['journalFields'],
    });

    if (!type) {
      throw new NotFoundException(`Тип журнала с ID ${id} не найден`);
    }

    return type;
  }

  // ✅ Получить все типы + их поля
  async findAll(): Promise<(JournalType & { journalFields: JournalField[] })[]> {
    return this.journalTypeRepository.find({
      where: { deletedAt: null },
      relations: ['journalFields'],
      order: { name: 'ASC' },
    });
  }

  // ✅ Создать тип журнала с полями
  async create(
    name: string,
    description?: string,
    fields: JournalFieldInput[] = [],
  ): Promise<JournalType & { journalFields: JournalField[] }> {
    // Проверка дубликата имени
    const existing = await this.journalTypeRepository.findOne({
      where: { name, deletedAt: null },
    });
    if (existing) {
      throw new ConflictException(`Тип журнала с именем "${name}" уже существует`);
    }

    /// Создаём тип с полями — всё через каскад!
    const type = this.journalTypeRepository.create({
      name,
      description,
      journalFields: fields.map((field) =>
        this.journalFieldRepository.create({
          ...field,
        }),
      ),
    });

    return await this.journalTypeRepository.save(type);
  }

  async update(
    id: number,
    name?: string,
    description?: string,
    fields?: JournalFieldInput[],
  ): Promise<JournalType & { journalFields: JournalField[] }> {
    const type = await this.journalTypeRepository.findOne({
      where: { id, deletedAt: null },
      relations: ['journalFields'],
    });

    if (!type) {
      throw new NotFoundException(`Тип журнала с ID ${id} не найден`);
    }

    // Проверка уникальности имени
    if (name && name !== type.name) {
      const isNameTaken = await this.journalTypeRepository.exists({
        where: { name, deletedAt: null, id: Not(id) },
      });
      if (isNameTaken) {
        throw new ConflictException(`Тип журнала с именем "${name}" уже существует`);
      }
      type.name = name;
    }

    if (description) type.description = description;

    // Обновляем поля
    if (fields) {
      // 1. Удаляем поля, которых нет в новом списке
      const newFieldNames = fields.map((f) => f.fieldName);

      const fieldsToDelete = type.journalFields.filter((f) => !newFieldNames.includes(f.fieldName));

      if (fieldsToDelete.length > 0) {
        // Удаляем из массива — TypeORM сам удалит при сохранении
        type.journalFields = type.journalFields.filter((f) => newFieldNames.includes(f.fieldName));
      }

      // 2. Обновляем или создаём поля
      const updatedFields = fields.map((field) => {
        const existing = type.journalFields.find((f) => f.fieldName === field.fieldName);

        if (existing) {
          existing.fieldType = field.fieldType;
          existing.isRequired = field.isRequired ?? existing.isRequired;
          existing.description = field.description ?? existing.description;
          return existing;
        } else {
          return this.journalFieldRepository.create({
            ...field,
          });
        }
      });

      // Добавляем новые поля в массив
      type.journalFields = [...type.journalFields, ...updatedFields];
    }

    // ✅ ВСЁ — через каскад!
    const savedType = await this.journalTypeRepository.save(type);

    return {
      ...savedType,
      journalFields: savedType.journalFields,
    };
  }

  // ✅ Мягкое удаление типа (все поля тоже "удаляются" — но не физически)
  async delete(id: number): Promise<void> {
    const result = await this.journalTypeRepository.softDelete(id);

    if (result.affected === 0) {
      throw new NotFoundException(`Тип журнала с ID ${id} не найден`);
    }
  }

  // ✅ Восстановить тип
  async restore(id: number): Promise<JournalType & { journalFields: JournalField[] }> {
    const type = await this.journalTypeRepository.findOne({
      where: { id, deletedAt: Not(null) },
      relations: ['journalFields'],
    });

    if (!type) {
      throw new NotFoundException(`Тип журнала с ID ${id} не найден или не был удалён`);
    }

    // Восстанавливаем тип
    await this.journalTypeRepository.restore(id); // ✅ TypeORM метод для soft-restore

    // Перезагружаем тип с полями
    return this.findOne(id);
  }
}
