"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.EmailService = void 0;
const common_1 = require("@nestjs/common");
let EmailService = class EmailService {
    constructor() {
        console.log('SERVICE EMAIL!');
    }
    async sendValidationEmail(email, emailToken) {
        console.log('EMAIL CODE DE VALIDATION');
        console.log(`A: ${email}`);
        console.log(`\n Votre code de validation est: ${emailToken}`);
        console.log(`\n Ce code expire dans 24 heures.`);
    }
    async send2FACode(email, emailToken) {
        console.log('2FA CODE DE VERIFICATION');
        console.log(`A: ${email}`);
        console.log(`\n Votre code 2FA est : ${emailToken}`);
        console.log(`\n Ce code expire dans 15 minutes.`);
    }
};
exports.EmailService = EmailService;
exports.EmailService = EmailService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [])
], EmailService);
//# sourceMappingURL=email.service.js.map