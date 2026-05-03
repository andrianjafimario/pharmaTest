import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Medicine } from './medicine.entity';
import { CreateMedicineDto } from './create-medicine.dto';
import { UpdateMedicineDto } from './update-medicine.dto';

export interface PaginatedMedicines {
    data: Medicine[];
    total: number;
    page: number;
    limit: number;
    totalPages: number;
}

@Injectable()
export class MedicinesService {
    constructor(
        @InjectRepository(Medicine)
        private readonly repo: Repository<Medicine>,
    ) {}

    async findAll(page = 1, limit = 10): Promise<PaginatedMedicines> {
        const safePage = Math.max(1, page);
        const safeLimit = Math.min(Math.max(1, limit), 100);
        const [data, total] = await this.repo.findAndCount({
            skip: (safePage - 1) * safeLimit,
            take: safeLimit,
            order: { id: 'ASC' },
        });

        return {
            data,
            total,
            page: safePage,
            limit: safeLimit,
            totalPages: Math.max(1, Math.ceil(total / safeLimit)),
        };
    }

    async create(createMedicineDto: CreateMedicineDto): Promise<Medicine> {
        const medicine = this.repo.create(createMedicineDto);
        return this.repo.save(medicine);
    }

    async update(id: number, updateMedicineDto: UpdateMedicineDto): Promise<Medicine> {
        const medicine = await this.repo.findOneBy({ id });
        if (!medicine) {
            throw new NotFoundException('Medicine not found');
        }
        Object.assign(medicine, updateMedicineDto);
        return this.repo.save(medicine);
    }

    async delete(id: number): Promise<void> {
        const result = await this.repo.delete(id);
        if (result.affected === 0) {
            throw new NotFoundException('Medicine not found');
        }
    }
}
