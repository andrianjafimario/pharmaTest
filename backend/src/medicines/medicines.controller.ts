import { Controller, Get, Post, Put, Delete, Body, Param, ParseIntPipe, UsePipes, ValidationPipe } from '@nestjs/common';
import { MedicinesService } from './medicines.service';
import { Medicine } from './medicine.entity';
import { CreateMedicineDto } from './create-medicine.dto';
import { UpdateMedicineDto } from './update-medicine.dto';

@Controller('medicines')
@UsePipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }))
export class MedicinesController {
constructor(private readonly medicinesService: MedicinesService) {}
@Get()
    async findAll(): Promise<Medicine[]> {
        return this.medicinesService.findAll();
    }

    @Post()
    async create(@Body() createMedicineDto: CreateMedicineDto): Promise<Medicine> {
        return this.medicinesService.create(createMedicineDto);
    }

    @Put(':id')
    async update(
        @Param('id', ParseIntPipe) id: number,
        @Body() updateMedicineDto: UpdateMedicineDto,
    ): Promise<Medicine> {
        return this.medicinesService.update(id, updateMedicineDto);
    }

    @Delete(':id')
    async delete(@Param('id', ParseIntPipe) id: number): Promise<void> {
        return this.medicinesService.delete(id);
    }
}

