import { Controller, Post, Body, HttpCode, HttpStatus } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { ValidateEmailDto } from './dto/validate-email.dto';
import { Verify2FADto } from './dto/verify-2fa.dto';
import { PublicEndpoint } from '../decorators/public-endpoint.decorator';

@ApiTags('Authentication')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  @PublicEndpoint()
  @ApiOperation({ summary: 'Register a new user' })
  @ApiResponse({ status: 201, description: 'User registered successfully' })
  @ApiResponse({ status: 409, description: 'Email already registered' })
  async register(@Body() registerDto: RegisterDto) {
    return this.authService.register(registerDto);
  }

  @Post('validate-email')
  @PublicEndpoint()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Validate email with token' })
  @ApiResponse({ status: 200, description: 'Email validated successfully' })
  @ApiResponse({ status: 400, description: 'Invalid or expired token' })
  async validateEmail(@Body() validateEmailDto: ValidateEmailDto) {
    return this.authService.validateEmail(validateEmailDto);
  }

  @Post('login')
  @PublicEndpoint()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Login and receive 2FA code' })
  @ApiResponse({ status: 200, description: '2FA code sent to email' })
  @ApiResponse({ status: 401, description: 'Invalid credentials' })
  async login(@Body() loginDto: LoginDto) {
    return this.authService.login(loginDto);
  }

  @Post('verify-2fa')
  @PublicEndpoint()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Verify 2FA code and get JWT token' })
  @ApiResponse({ status: 200, description: 'Authentication successful' })
  @ApiResponse({ status: 401, description: 'Invalid or expired code' })
  async verify2FA(@Body() verify2FADto: Verify2FADto) {
    return this.authService.verify2FA(verify2FADto);
  }
}
