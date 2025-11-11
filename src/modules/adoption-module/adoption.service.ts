import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from 'src/services/prisma.service';
import { Adopted, Species } from '@prisma/client';

import { CreateAdoptionDto } from './dto/create-adoption.dto';
import { AdoptionResponse } from './dto/get-adoption.dto';

@Injectable()
export class AdoptionService {
  constructor(private readonly model: PrismaService) {}

  async create(userId: string, createAdoptionDto: CreateAdoptionDto): Promise<AdoptionResponse> {
    try {
      const { animalId, zipCode, country, city, street, state, number, neighborhood, complement } = createAdoptionDto;

      const adoption = await this.model.adoption.create({
        data: {
          userId,
          animalId,   
          zipCode,
          country,
          city,
          street,
          state,
          number,
          neighborhood,
          complement,
        },
        include: {
            Animal: {
                include: {
                    photosAnimal: true,
                },
            },
            User: true,
            adopter: true,
        }
      });

      const response: AdoptionResponse = {
        id: adoption.id,
        user: adoption.User,
        animal: adoption.Animal,
        adopter: adoption.adopter,
            zipCode: adoption.zipCode,
            country: adoption.country,
            city: adoption.city,
            street: adoption.street,
            number: adoption.number,
            neighborhood: adoption.neighborhood,
            complement: adoption.complement,
        adopted: adoption.adopted,
        adoptedAt: adoption.adoptedAt,
        createdAt: adoption.createdAt,
        updatedAt: adoption.updatedAt,
      }

      return response;
    } catch (error) {
      console.log(`CREATE ADOPTION ERROR: ${error}`);
      throw new ConflictException(`Error creating adoption: ${error}`);
    }
  }

  async findOne(id: string): Promise<AdoptionResponse> {
    try {
      const adoption = await this.model.adoption.findUnique({
        where: {
          id: id,
        },
       include: {
            Animal: {
                include: {
                    photosAnimal: true,
                },
            },
            User: true,
            adopter: true,
        }
      });

      const response: AdoptionResponse = {
        id: adoption.id,
        user: adoption.User,
        animal: adoption.Animal,
        adopter: adoption.adopter,
            zipCode: adoption.zipCode,
            country: adoption.country,
            city: adoption.city,
            street: adoption.street,
            number: adoption.number,
            neighborhood: adoption.neighborhood,
            complement: adoption.complement,
        adopted: adoption.adopted,
        adoptedAt: adoption.adoptedAt,
        createdAt: adoption.createdAt,
        updatedAt: adoption.updatedAt,
      }

      return response;
    } catch (error) {
      console.log(`FIND ADOPTION ERROR: ${error}`);
      throw new NotFoundException(`Error find adoption: ${error}`);
    }
  }

  async findAll(
    page: number,
    perPage: number,
    species?: Species,
    adopted?: boolean,
    search?: string,
  ): Promise<AdoptionResponse[]> {
    try {
      const adoptions = await this.model.adoption.findMany({
        where: {
          adopted: adopted,
          Animal: {
              OR: [{ name: { contains: search } }, { breed: { contains: search } }],
              species: species,
            }
        },
        skip: (page - 1) * perPage,
        take: perPage,
         include: {
            Animal: {
                include: {
                    photosAnimal: true,
                },
            },
            User: true,
            adopter: true,
        }
      });

        const response: AdoptionResponse[] = adoptions.map((adoption) => ({
        id: adoption.id,
        user: adoption.User,
        animal: adoption.Animal,
        adopter: adoption.adopter,
        zipCode: adoption.zipCode,
        country: adoption.country,
        city: adoption.city,
        street: adoption.street,
        number: adoption.number,
        neighborhood: adoption.neighborhood,
        complement: adoption.complement,
        adopted: adoption.adopted,
        adoptedAt: adoption.adoptedAt,
        createdAt: adoption.createdAt,
        updatedAt: adoption.updatedAt,
      }));

      return response;
    } catch (error) {
      console.log(`FIND ALL ADOPTIONS ERROR: ${error}`);
      throw new NotFoundException(`Error find all adoptions: ${error}`);
    }
  }
}
