import { Repository } from 'typeorm';
import { VisitedLocation } from '../entities/visited-location.entity';
import { CreateLocationDto } from './dto/create-location.dto';
import { UpdateLocationDto } from './dto/update-location.dto';
export declare class LocationsService {
    private locationRepository;
    constructor(locationRepository: Repository<VisitedLocation>);
    create(userId: number, createLocationDto: CreateLocationDto): Promise<{
        message: string;
        location: VisitedLocation;
    }>;
    findAllByUser(userId: number): Promise<{
        count: number;
        locations: VisitedLocation[];
    }>;
    findOne(id: number, userId: number): Promise<VisitedLocation>;
    update(id: number, userId: number, updateLocationDto: UpdateLocationDto): Promise<{
        message: string;
        location: VisitedLocation;
    }>;
    remove(id: number, userId: number): Promise<{
        message: string;
    }>;
    findAll(): Promise<{
        count: number;
        locations: {
            id: number;
            country: string;
            city: string;
            description: string;
            visitDate: Date;
            rating: number;
            user: {
                id: number;
                email: string;
            };
        }[];
    }>;
}
