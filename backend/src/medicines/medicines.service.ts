import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Medicine } from './medicine.entity';
import { CreateMedicineDto } from './create-medicine.dto';
import { UpdateMedicineDto } from './update-medicine.dto';


@Injectable()
export class MedicinesService {
    constructor(
        @InjectRepository(Medicine)
        private readonly repo: Repository<Medicine>,
    ) {}

    async findAll(): Promise<Medicine[]> {
        return this.repo.find();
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
