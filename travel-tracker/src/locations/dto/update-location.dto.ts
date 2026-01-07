import { IsOptional, IsString, IsDateString, IsNumber, Min, Max } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateLocationDto {
  @ApiProperty({ example: 'France', required: false })
  @IsOptional()
  @IsString()
  country?: string;

  @ApiProperty({ example: 'Paris', required: false })
  @IsOptional()
  @IsString()
  city?: string;

  @ApiProperty({ example: 'Beautiful city with amazing architecture', required: false })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty({ example: '2024-06-15', required: false })
  @IsOptional()
  @IsDateString()
  visitDate?: string;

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
