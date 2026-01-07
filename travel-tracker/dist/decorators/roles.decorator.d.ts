import { NestjsTpRole } from '../enums/nestjs-tp-role.enum';
export declare const ROLES_KEY = "roles";
export declare const Roles: (...roles: NestjsTpRole[]) => import("@nestjs/common").CustomDecorator<string>;
