import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { NotFoundException } from '@nestjs/common';
import { MedicinesService } from './medicines.service';
import { Medicine } from './medicine.entity';

describe('MedicinesService', () => {
  let service: MedicinesService;
  let repository: {
    findAndCount: jest.Mock;
    create: jest.Mock;
    save: jest.Mock;
    findOneBy: jest.Mock;
    delete: jest.Mock;
  };

  const medicine: Medicine = {
    id: 1,
    name: 'Paracetamol',
    price: 1.5,
    stock: 100,
  };

  beforeEach(async () => {
    repository = {
      findAndCount: jest.fn(),
      create: jest.fn(),
      save: jest.fn(),
      findOneBy: jest.fn(),
      delete: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        MedicinesService,
        {
          provide: getRepositoryToken(Medicine),
          useValue: repository,
        },
      ],
    }).compile();

    service = module.get<MedicinesService>(MedicinesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should return all medicines', async () => {
    repository.findAndCount.mockResolvedValue([[medicine], 1]);

    await expect(service.findAll(1, 10)).resolves.toEqual({
      data: [medicine],
      total: 1,
      page: 1,
      limit: 10,
      totalPages: 1,
    });
    expect(repository.findAndCount).toHaveBeenCalledWith({
      skip: 0,
      take: 10,
      order: { id: 'ASC' },
    });
  });

  it('should create a medicine', async () => {
    const dto = { name: 'Paracetamol', price: 1.5, stock: 100 };
    repository.create.mockReturnValue(medicine);
    repository.save.mockResolvedValue(medicine);

    await expect(service.create(dto)).resolves.toEqual(medicine);
    expect(repository.create).toHaveBeenCalledWith(dto);
    expect(repository.save).toHaveBeenCalledWith(medicine);
  });

  it('should update an existing medicine', async () => {
    const dto = { name: 'Ibuprofen', price: 2.1, stock: 50 };
    const updatedMedicine = { ...medicine, ...dto };
    repository.findOneBy.mockResolvedValue({ ...medicine });
    repository.save.mockResolvedValue(updatedMedicine);

    await expect(service.update(1, dto)).resolves.toEqual(updatedMedicine);
    expect(repository.findOneBy).toHaveBeenCalledWith({ id: 1 });
  });

  it('should throw when updating a missing medicine', async () => {
    repository.findOneBy.mockResolvedValue(null);

    await expect(
      service.update(999, { name: 'Unknown', price: 1, stock: 0 }),
    ).rejects.toBeInstanceOf(NotFoundException);
  });

  it('should delete an existing medicine', async () => {
    repository.delete.mockResolvedValue({ affected: 1 });

    await expect(service.delete(1)).resolves.toBeUndefined();
    expect(repository.delete).toHaveBeenCalledWith(1);
  });

  it('should throw when deleting a missing medicine', async () => {
    repository.delete.mockResolvedValue({ affected: 0 });

    await expect(service.delete(999)).rejects.toBeInstanceOf(NotFoundException);
  });
});
