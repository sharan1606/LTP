export declare class EmailService {
    constructor();
    sendValidationEmail(email: string, emailToken: string): Promise<void>;
    send2FACode(email: string, emailToken: string): Promise<void>;
}
