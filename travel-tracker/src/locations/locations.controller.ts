import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Request } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { LocationsService } from './locations.service';
import { CreateLocationDto } from './dto/create-location.dto';
import { UpdateLocationDto } from './dto/update-location.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../decorators/roles.decorator';
import { NestjsTpRole } from '../enums/nestjs-tp-role.enum';

@ApiTags('Locations')
@Controller('locations')
@UseGuards(JwtAuthGuard, RolesGuard)
@ApiBearerAuth()
export class LocationsController {
  constructor(private readonly locationsService: LocationsService) {}

  @Post()
  @ApiOperation({ summary: 'Add a new visited location (User only)' })
  @ApiResponse({ status: 201, description: 'Location added successfully' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  async create(@Request() req, @Body() createLocationDto: CreateLocationDto) {
    return this.locationsService.create(req.user.userId, createLocationDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all locations of the authenticated user' })
  @ApiResponse({ status: 200, description: 'User locations retrieved successfully' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  async findAllByUser(@Request() req) {
    return this.locationsService.findAllByUser(req.user.userId);
  }

  @Get('admin/all')
  @Roles(NestjsTpRole.ADMIN)
  @ApiOperation({ summary: 'Get all locations from all users (Admin only)' })
  @ApiResponse({ status: 200, description: 'All locations retrieved successfully' })
  @ApiResponse({ status: 403, description: 'Forbidden - Admin access required' })
  async findAll() {
    return this.locationsService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a specific location (User can only access their own)' })
  @ApiResponse({ status: 200, description: 'Location retrieved successfully' })
  @ApiResponse({ status: 403, description: 'Forbidden - Can only access own locations' })
  @ApiResponse({ status: 404, description: 'Location not found' })
  async findOne(@Request() req, @Param('id') id: string) {
    return this.locationsService.findOne(+id, req.user.userId);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a location (User can only update their own)' })
  @ApiResponse({ status: 200, description: 'Location updated successfully' })
  @ApiResponse({ status: 403, description: 'Forbidden - Can only update own locations' })
  @ApiResponse({ status: 404, description: 'Location not found' })
  async update(
    @Request() req,
    @Param('id') id: string,
    @Body() updateLocationDto: UpdateLocationDto,
  ) {
    return this.locationsService.update(+id, req.user.userId, updateLocationDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a location (User can only delete their own)' })
  @ApiResponse({ status: 200, description: 'Location deleted successfully' })
  @ApiResponse({ status: 403, description: 'Forbidden - Can only delete own locations' })
  @ApiResponse({ status: 404, description: 'Location not found' })
  async remove(@Request() req, @Param('id') id: string) {
    return this.locationsService.remove(+id, req.user.userId);
  }
}
