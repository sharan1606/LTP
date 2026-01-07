import { IsEmail, IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class ValidateEmailDto {
  @ApiProperty({ example: 'user@example.com' })
  @IsEmail()
  @IsNotEmpty()
  email: string;

  @ApiProperty({ example: '123456' })
  @IsNotEmpty()
  @IsString()
  emailToken: string;

  @ApiProperty({ example: 'tp-nestjs-watchlist', required: false })
  @IsOptional()
  @IsString()
  source?: string = 'tp-nestjs-watchlist';
}
