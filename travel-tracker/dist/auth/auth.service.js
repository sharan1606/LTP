"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const jwt_1 = require("@nestjs/jwt");
const bcrypt = __importStar(require("bcrypt"));
const user_entity_1 = require("../entities/user.entity");
const email_service_1 = require("../email/email.service");
let AuthService = class AuthService {
    userRepository;
    jwtService;
    emailService;
    constructor(userRepository, jwtService, emailService) {
        this.userRepository = userRepository;
        this.jwtService = jwtService;
        this.emailService = emailService;
    }
    generateEmailToken() {
        return Math.floor(100000 + Math.random() * 900000).toString();
    }
    async register(registerDto) {
        const { email, password } = registerDto;
        const existingUser = await this.userRepository.findOne({ where: { email } });
        if (existingUser) {
            throw new common_1.ConflictException('Email déjà enregistré');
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
    async validateEmail(validateEmailDto) {
        const { email, emailToken } = validateEmailDto;
        const user = await this.userRepository.findOne({ where: { email } });
        if (!user) {
            throw new common_1.BadRequestException('Utilisateur non trouvé');
        }
        if (user.emailValidatedAt) {
            throw new common_1.BadRequestException('Email déjà validé');
        }
        if (user.emailToken !== emailToken) {
            throw new common_1.BadRequestException('Code de validation invalide');
        }
        if (!user.emailTokenExpiry || user.emailTokenExpiry < new Date()) {
            throw new common_1.BadRequestException('Code de validation expiré');
        }
        user.emailValidatedAt = new Date();
        user.emailToken = null;
        user.emailTokenExpiry = null;
        await this.userRepository.save(user);
        return {
            message: 'Email validé avec succès. Vous pouvez maintenant vous connecter.',
        };
    }
    async login(loginDto) {
        const { email, password } = loginDto;
        const user = await this.userRepository.findOne({ where: { email } });
        if (!user) {
            throw new common_1.UnauthorizedException('Identifiants invalides');
        }
        if (!user.emailValidatedAt) {
            throw new common_1.UnauthorizedException('Veuillez valider votre email d\'abord');
        }
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            throw new common_1.UnauthorizedException('Identifiants invalides');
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
    async verify2FA(verify2FADto) {
        const { email, emailToken } = verify2FADto;
        const user = await this.userRepository.findOne({ where: { email } });
        if (!user) {
            throw new common_1.UnauthorizedException('Identifiants invalides');
        }
        if (user.emailToken !== emailToken) {
            throw new common_1.UnauthorizedException('Code de vérification invalide');
        }
        if (!user.emailTokenExpiry || user.emailTokenExpiry < new Date()) {
            throw new common_1.UnauthorizedException('Code de vérification expiré');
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
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(user_entity_1.User)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        jwt_1.JwtService,
        email_service_1.EmailService])
], AuthService);
//# sourceMappingURL=auth.service.js.map