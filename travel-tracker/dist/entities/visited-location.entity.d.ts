import { User } from './user.entity';
export declare class VisitedLocation {
    id: number;
    country: string;
    city: string;
    description: string;
    visitDate: Date;
    rating: number;
    user: User;
    userId: number;
    createdAt: Date;
    updatedAt: Date;
}
