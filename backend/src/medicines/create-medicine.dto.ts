import { IsString, IsNumber, Min, IsNotEmpty } from 'class-validator';

export class CreateMedicineDto {
    @IsString()
    @IsNotEmpty()
    name: string;

    @IsNumber({ maxDecimalPlaces: 2 })
    @Min(0.01)
    price: number;

    @IsNumber()
    @Min(0)
    stock: number;
}
