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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.LocationsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const visited_location_entity_1 = require("../entities/visited-location.entity");
let LocationsService = class LocationsService {
    locationRepository;
    constructor(locationRepository) {
        this.locationRepository = locationRepository;
    }
    async create(userId, createLocationDto) {
        const location = this.locationRepository.create({
            ...createLocationDto,
            userId,
        });
        await this.locationRepository.save(location);
        return {
            message: 'Lieu ajouté avec succès',
            location,
        };
    }
    async findAllByUser(userId) {
        const locations = await this.locationRepository.find({
            where: { userId },
            order: { visitDate: 'DESC' },
        });
        return {
            count: locations.length,
            locations,
        };
    }
    async findOne(id, userId) {
        const location = await this.locationRepository.findOne({
            where: { id },
        });
        if (!location) {
            throw new common_1.NotFoundException('Lieu non trouvé');
        }
        if (location.userId !== userId) {
            throw new common_1.ForbiddenException('Vous ne pouvez accéder qu\'à vos propres lieux');
        }
        return location;
    }
    async update(id, userId, updateLocationDto) {
        const location = await this.findOne(id, userId);
        Object.assign(location, updateLocationDto);
        await this.locationRepository.save(location);
        return {
            message: 'Lieu mis à jour avec succès',
            location,
        };
    }
    async remove(id, userId) {
        const location = await this.findOne(id, userId);
        await this.locationRepository.remove(location);
        return {
            message: 'Lieu supprimé avec succès',
        };
    }
    async findAll() {
        const locations = await this.locationRepository.find({
            relations: ['user'],
            order: { visitDate: 'DESC' },
        });
        return {
            count: locations.length,
            locations: locations.map(loc => ({
                id: loc.id,
                country: loc.country,
                city: loc.city,
                description: loc.description,
                visitDate: loc.visitDate,
                rating: loc.rating,
                user: {
                    id: loc.user.id,
                    email: loc.user.email,
                },
            })),
        };
    }
};
exports.LocationsService = LocationsService;
exports.LocationsService = LocationsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(visited_location_entity_1.VisitedLocation)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], LocationsService);
//# sourceMappingURL=locations.service.js.map