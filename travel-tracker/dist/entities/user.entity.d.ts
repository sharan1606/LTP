import { NestjsTpRole } from '../enums/nestjs-tp-role.enum';
import { VisitedLocation } from './visited-location.entity';
export declare class User {
    id: number;
    email: string;
    password: string;
    role: NestjsTpRole;
    emailValidatedAt: Date | null;
    emailToken: string | null;
    emailTokenExpiry: Date | null;
    visitedLocations: VisitedLocation[];
    createdAt: Date;
    updatedAt: Date;
}
