import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { VisitedLocation } from '../entities/visited-location.entity';
import { CreateLocationDto } from './dto/create-location.dto';
import { UpdateLocationDto } from './dto/update-location.dto';

@Injectable()
export class LocationsService {
  constructor(
    @InjectRepository(VisitedLocation)
    private locationRepository: Repository<VisitedLocation>,
  ) {}

  async create(userId: number, createLocationDto: CreateLocationDto) {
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

  async findAllByUser(userId: number) {
    const locations = await this.locationRepository.find({
      where: { userId },
      order: { visitDate: 'DESC' },
    });

    return {
      count: locations.length,
      locations,
    };
  }

  async findOne(id: number, userId: number) {
    const location = await this.locationRepository.findOne({
      where: { id },
    });

    if (!location) {
      throw new NotFoundException('Lieu non trouvé');
    }

    if (location.userId !== userId) {
      throw new ForbiddenException('Vous ne pouvez accéder qu\'à vos propres lieux');
    }

    return location;
  }

  async update(id: number, userId: number, updateLocationDto: UpdateLocationDto) {
    const location = await this.findOne(id, userId);

    Object.assign(location, updateLocationDto);
    await this.locationRepository.save(location);

    return {
      message: 'Lieu mis à jour avec succès',
      location,
    };
  }

  async remove(id: number, userId: number) {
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
}
