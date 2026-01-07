import { Injectable, UnauthorizedException, BadRequestException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { User } from '../entities/user.entity';
import { EmailService } from '../email/email.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { ValidateEmailDto } from './dto/validate-email.dto';
import { Verify2FADto } from './dto/verify-2fa.dto';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
    private jwtService: JwtService,
    private emailService: EmailService,
  ) {}

  private generateEmailToken(): string {
    return Math.floor(100000 + Math.random() * 900000).toString();
  }

  async register(registerDto: RegisterDto) {
    const { email, password } = registerDto;

    const existingUser = await this.userRepository.findOne({ where: { email } });
    if (existingUser) {
      throw new ConflictException('Email déjà enregistré');
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const emailToken = this.generateEmailToken();
    const emailTokenExpiry = new Date();
    emailTokenExpiry.setHours(emailTokenExpiry.getHours() + 24);

    const user = this.userRepository.create({
      email,
      password: hashedPassword,
      emailToken,
      emailTokenExpiry,
    });

    await this.userRepository.save(user);
    await this.emailService.sendValidationEmail(email, emailToken);

    return {
      message: 'Inscription réussie. Veuillez vérifier votre email pour valider votre compte.',
      email: user.email,
    };
  }

  async validateEmail(validateEmailDto: ValidateEmailDto) {
    const { email, emailToken } = validateEmailDto;

    const user = await this.userRepository.findOne({ where: { email } });
    if (!user) {
      throw new BadRequestException('Utilisateur non trouvé');
    }

    if (user.emailValidatedAt) {
      throw new BadRequestException('Email déjà validé');
    }

    if (user.emailToken !== emailToken) {
      throw new BadRequestException('Code de validation invalide');
    }

    if (!user.emailTokenExpiry || user.emailTokenExpiry < new Date()) {
      throw new BadRequestException('Code de validation expiré');
    }

    user.emailValidatedAt = new Date();
    user.emailToken = null;
    user.emailTokenExpiry = null;
    await this.userRepository.save(user);

    return {
      message: 'Email validé avec succès. Vous pouvez maintenant vous connecter.',
    };
  }

  async login(loginDto: LoginDto) {
    const { email, password } = loginDto;

    const user = await this.userRepository.findOne({ where: { email } });
    if (!user) {
      throw new UnauthorizedException('Identifiants invalides');
    }

    if (!user.emailValidatedAt) {
      throw new UnauthorizedException('Veuillez valider votre email d\'abord');
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      throw new UnauthorizedException('Identifiants invalides');
    }

    const emailToken = this.generateEmailToken();
    const emailTokenExpiry = new Date();
    emailTokenExpiry.setMinutes(emailTokenExpiry.getMinutes() + 15);

    user.emailToken = emailToken;
    user.emailTokenExpiry = emailTokenExpiry;
    await this.userRepository.save(user);

    await this.emailService.send2FACode(email, emailToken);

    return {
      message: 'Un code de vérification a été envoyé à votre email',
      email: user.email,
    };
  }

  async verify2FA(verify2FADto: Verify2FADto) {
    const { email, emailToken } = verify2FADto;

    const user = await this.userRepository.findOne({ where: { email } });
    if (!user) {
      throw new UnauthorizedException('Identifiants invalides');
    }

    if (user.emailToken !== emailToken) {
      throw new UnauthorizedException('Code de vérification invalide');
    }

    if (!user.emailTokenExpiry || user.emailTokenExpiry < new Date()) {
      throw new UnauthorizedException('Code de vérification expiré');
    }

    user.emailToken = null;
    user.emailTokenExpiry = null;
    await this.userRepository.save(user);

    const payload = { email: user.email, sub: user.id, role: user.role };
    const access_token = this.jwtService.sign(payload);

    return {
      access_token,
      user: {
        id: user.id,
        email: user.email,
        role: user.role,
      },
    };
  }
}
