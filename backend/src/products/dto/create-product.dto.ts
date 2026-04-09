import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsNotEmpty, IsNumber, IsOptional, IsString, Min } from 'class-validator';

export class CreateProductDto {
  @ApiProperty({ example: 'Fertilizante Orgánico' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({ example: 'Fertilizante natural para cultivos' })
  @IsString()
  @IsNotEmpty()
  description: string;

  @ApiProperty({ example: 15000 })
  @IsNumber()
  @Min(0)
  price: number;

  @ApiProperty({ example: 10 })
  @IsNumber()
  @Min(0)
  stock: number;

  @ApiProperty({ example: 'Agroinsumos' })
  @IsString()
  @IsNotEmpty()
  category: string;

  @ApiProperty({ example: true, required: false })
  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}