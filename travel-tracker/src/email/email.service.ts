import { Injectable } from '@nestjs/common';

@Injectable()
export class EmailService {
  constructor() {
    console.log('SERVICE EMAIL!');
  }

  async sendValidationEmail(email: string, emailToken: string): Promise<void> {
    console.log('EMAIL CODE DE VALIDATION');
    console.log(`A: ${email}`);
    console.log(`\n Votre code de validation est: ${emailToken}`);
    console.log(`\n Ce code expire dans 24 heures.`);
  }

  async send2FACode(email: string, emailToken: string): Promise<void> {
    console.log('2FA CODE DE VERIFICATION');
    console.log(`A: ${email}`);
    console.log(`\n Votre code 2FA est : ${emailToken}`);
    console.log(`\n Ce code expire dans 15 minutes.`);
  }
}
