import { Body, Controller, Post, Req, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { AdoptionService } from './adoption.service';
import { CreateAdoptionDto } from './dto/create-adoption.dto';
import { AdoptionResponse } from './dto/get-adoption.dto';
import { AuthUserGuard } from '../auth-module/auth-user.guards';
import { Request } from 'express';
import { ApiQuery } from '@nestjs/swagger';
import { Species } from '@prisma/client';
import { Get, Param, Query } from '@nestjs/common';

@ApiTags('Adoptions')
@Controller('adoptions')
export class AdoptionController {
  constructor(private readonly adoptionService: AdoptionService) {}

  @Post('v1/adoption')
  @UseGuards(AuthUserGuard)
  @ApiBearerAuth()
  async create(
    @Req() req: Request,
    @Body() createAdoptionDto: CreateAdoptionDto,
  ): Promise<AdoptionResponse> {
    const anyReq: any = req as any;
    const userId: string = anyReq.auth?.user?.id;
    console.log('REQUEST:', req);
    console.log('USER ID:', userId);


    return this.adoptionService.create(userId, createAdoptionDto);
  }

  @ApiQuery({ name: 'page', required: false, type: Number })
  @ApiQuery({ name: 'perPage', required: false, type: Number })
  @ApiQuery({ name: 'species', required: false, enum: Species })
  @ApiQuery({ name: 'adopted', required: false, type: Boolean })
  @ApiQuery({ name: 'search', required: false })
  @Get('v1/adoptions')
  async findAll(
    @Query('page') page: number = 1,
    @Query('perPage') perPage: number = 10,
    @Query('species') species?: Species,
    @Query('adopted') adopted?: boolean,
    @Query('search') search?: string,
  ): Promise<AdoptionResponse[]> {
    return this.adoptionService.findAll(page, perPage, species, adopted, search);
  }

  @Get('v1/adoption/:id')
  async findOne(@Param('id') id: string): Promise<AdoptionResponse> {
    return this.adoptionService.findOne(id);
  }
}
