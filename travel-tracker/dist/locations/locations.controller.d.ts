import { LocationsService } from './locations.service';
import { CreateLocationDto } from './dto/create-location.dto';
import { UpdateLocationDto } from './dto/update-location.dto';
export declare class LocationsController {
    private readonly locationsService;
    constructor(locationsService: LocationsService);
    create(req: any, createLocationDto: CreateLocationDto): Promise<{
        message: string;
        location: import("../entities/visited-location.entity").VisitedLocation;
    }>;
    findAllByUser(req: any): Promise<{
        count: number;
        locations: import("../entities/visited-location.entity").VisitedLocation[];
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
    findOne(req: any, id: string): Promise<import("../entities/visited-location.entity").VisitedLocation>;
    update(req: any, id: string, updateLocationDto: UpdateLocationDto): Promise<{
        message: string;
        location: import("../entities/visited-location.entity").VisitedLocation;
    }>;
    remove(req: any, id: string): Promise<{
        message: string;
    }>;
}
