import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { ValidateEmailDto } from './dto/validate-email.dto';
import { Verify2FADto } from './dto/verify-2fa.dto';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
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
