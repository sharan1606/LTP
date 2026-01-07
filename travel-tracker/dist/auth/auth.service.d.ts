import { Repository } from 'typeorm';
import { JwtService } from '@nestjs/jwt';
import { User } from '../entities/user.entity';
import { EmailService } from '../email/email.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { ValidateEmailDto } from './dto/validate-email.dto';
import { Verify2FADto } from './dto/verify-2fa.dto';
export declare class AuthService {
    private userRepository;
    private jwtService;
    private emailService;
    constructor(userRepository: Repository<User>, jwtService: JwtService, emailService: EmailService);
    private generateEmailToken;
    register(registerDto: RegisterDto): Promise<{
        message: string;
        email: string;
    }>;
    validateEmail(validateEmailDto: ValidateEmailDto): Promise<{
        message: string;
    }>;
    login(loginDto: LoginDto): Promise<{
        message: string;
        email: string;
    }>;
    verify2FA(verify2FADto: Verify2FADto): Promise<{
        access_token: string;
        user: {
            id: number;
            email: string;
            role: import("../enums/nestjs-tp-role.enum").NestjsTpRole;
        };
    }>;
}
