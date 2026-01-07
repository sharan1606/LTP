import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { LocationsService } from './locations.service';
import { LocationsController } from './locations.controller';
import { VisitedLocation } from '../entities/visited-location.entity';

@Module({
  imports: [TypeOrmModule.forFeature([VisitedLocation])],
  controllers: [LocationsController],
  providers: [LocationsService],
})
export class LocationsModule {}
