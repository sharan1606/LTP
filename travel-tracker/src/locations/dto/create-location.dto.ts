import { IsNotEmpty, IsString, IsOptional, IsDateString, IsNumber, Min, Max } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateLocationDto {
  @ApiProperty({ example: 'France' })
  @IsNotEmpty()
  @IsString()
  country: string;

  @ApiProperty({ example: 'Paris' })
  @IsNotEmpty()
  @IsString()
  city: string;

  @ApiProperty({ example: 'Beautiful city with amazing architecture', required: false })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty({ example: '2024-06-15' })
  @IsNotEmpty()
  @IsDateString()
  visitDate: string;

  @ApiProperty({ example: 5, required: false, minimum: 1, maximum: 5 })
  @IsOptional()
  @IsNumber()
  @Min(1)
  @Max(5)
  rating?: number;

  @ApiProperty({ example: 'tp-nestjs-watchlist', required: false })
  @IsOptional()
  @IsString()
  source?: string = 'tp-nestjs-watchlist';
}
