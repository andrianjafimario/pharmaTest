import { Test, TestingModule } from '@nestjs/testing';
import { MedicinesController } from './medicines.controller';
import { MedicinesService } from './medicines.service';
import { Medicine } from './medicine.entity';

describe('MedicinesController', () => {
  let controller: MedicinesController;
  let service: {
    findAll: jest.Mock;
    create: jest.Mock;
    update: jest.Mock;
    delete: jest.Mock;
  };

  const medicine: Medicine = {
    id: 1,
    name: 'Paracetamol',
    price: 1.5,
    stock: 100,
  };

  beforeEach(async () => {
    service = {
      findAll: jest.fn(),
      create: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      controllers: [MedicinesController],
      providers: [
        {
          provide: MedicinesService,
          useValue: service,
        },
      ],
    }).compile();

    controller = module.get<MedicinesController>(MedicinesController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should return medicines', async () => {
    const result = {
      data: [medicine],
      total: 1,
      page: 1,
      limit: 10,
      totalPages: 1,
    };
    service.findAll.mockResolvedValue(result);

    await expect(controller.findAll(1, 10)).resolves.toEqual(result);
    expect(service.findAll).toHaveBeenCalledWith(1, 10);
  });

  it('should create a medicine', async () => {
    const dto = { name: 'Paracetamol', price: 1.5, stock: 100 };
    service.create.mockResolvedValue(medicine);

    await expect(controller.create(dto)).resolves.toEqual(medicine);
    expect(service.create).toHaveBeenCalledWith(dto);
  });

  it('should update a medicine', async () => {
    const dto = { name: 'Ibuprofen', price: 2.1, stock: 50 };
    const updatedMedicine = { ...medicine, ...dto };
    service.update.mockResolvedValue(updatedMedicine);

    await expect(controller.update(1, dto)).resolves.toEqual(updatedMedicine);
    expect(service.update).toHaveBeenCalledWith(1, dto);
  });

  it('should delete a medicine', async () => {
    service.delete.mockResolvedValue(undefined);

    await expect(controller.delete(1)).resolves.toBeUndefined();
    expect(service.delete).toHaveBeenCalledWith(1);
  });
});
