import { Body, Controller, DefaultValuePipe, Delete, Get, Param, ParseIntPipe, Post, Put, Query, UsePipes, ValidationPipe } from '@nestjs/common';
import { MedicinesService, PaginatedMedicines } from './medicines.service';
import { Medicine } from './medicine.entity';
import { CreateMedicineDto } from './create-medicine.dto';
import { UpdateMedicineDto } from './update-medicine.dto';

@Controller('medicines')
@UsePipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }))
export class MedicinesController {
    constructor(private readonly medicinesService: MedicinesService) {}

    @Get()
    async findAll(
        @Query('page', new DefaultValuePipe(1), ParseIntPipe) page: number,
        @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
    ): Promise<PaginatedMedicines> {
        return this.medicinesService.findAll(page, limit);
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
