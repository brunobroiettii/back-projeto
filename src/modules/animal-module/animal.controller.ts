import { Body, Controller, Get, Param, Post, Query, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiQuery, ApiTags } from '@nestjs/swagger';
import { AnimalService } from './animal.service';
import { CreateAnimalDto } from './dto/create-animal.dto';
import { AnimalResponse } from './dto/get-animal.dto';
import { Adopted, Species } from '@prisma/client';
import { AuthUserGuard } from '../auth-module/auth-user.guards';

@ApiTags('Animals')
@Controller('animals')
export class AnimalController {
  constructor(private readonly animalService: AnimalService) {}

  @Post('v1/animal')
  @UseGuards(AuthUserGuard)
  @ApiBearerAuth()
  async create(@Body() createAnimalDto: CreateAnimalDto): Promise<AnimalResponse> {
    return this.animalService.create(createAnimalDto);
  }

  @Get('v1/animal/:id')
  async findOne(@Param('id') id: string): Promise<AnimalResponse> {
    return this.animalService.findOne(id);
  }

  @Get('v1/animal')
  @ApiQuery({ name: 'page', required: false, type: Number })
  @ApiQuery({ name: 'perPage', required: false, type: Number })
  @ApiQuery({ name: 'species', required: false, enum: Species })
  @ApiQuery({ name: 'status', required: false, enum: Adopted })
  @ApiQuery({ name: 'search', required: false })
  async findAll(
    @Query('page') page: number = 1,
    @Query('perPage') perPage: number = 10,
    @Query('species') species?: Species,
    @Query('status') status?: Adopted,
    @Query('search') search?: string,
  ): Promise<AnimalResponse[]> {
    return this.animalService.findAll(page, perPage, species, status, search);
  }
}
