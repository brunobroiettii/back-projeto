import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from 'src/services/prisma.service';
import { Adopted, Species } from '@prisma/client';
import { AnimalResponse } from './dto/get-animal.dto';
import { CreateAnimalDto } from './dto/create-animal.dto';

@Injectable()
export class AnimalService {
  constructor(private readonly model: PrismaService) {}

  async create(createAnimalDto: CreateAnimalDto): Promise<AnimalResponse> {
    try {
      const { name, species, breed, age, size, description, gender, adopted } =
        createAnimalDto;

      const animal = await this.model.animal.create({
        data: {
          name,
          species,
          breed,
          age,
          size,
          description,
          gender,
          adopted,
        },
      });

      const response: AnimalResponse = {
        id: animal.id,
        name: animal.name,
        species: animal.species,
        breed: animal.breed,
        age: animal.age,
        size: animal.size,
        description: animal.description,
        gender: animal.gender,
        adopted: animal.adopted,
        createdAt: animal.createdAt,
        updatedAt: animal.updatedAt,
      };

      return response;
    } catch (error) {
      console.log(`CREATE ANIMAL ERROR: ${error}`);
      throw new ConflictException(`Error creating animal: ${error}`);
    }
  }

  async findOne(id: string): Promise<AnimalResponse> {
    try {
      const animal = await this.model.animal.findUnique({
        where: {
          id: id,
        },
        include: {
          photosAnimal: true,
        },
      });

      const response: AnimalResponse = {
        id: animal.id,
        name: animal.name,
        species: animal.species,
        breed: animal.breed,
        age: animal.age,
        size: animal.size,
        description: animal.description,
        gender: animal.gender,
        adopted: animal.adopted,
        createdAt: animal.createdAt,
        updatedAt: animal.updatedAt,
        photosAnimal: animal.photosAnimal,
      };

      return response;
    } catch (error) {
      console.log(`FIND ANIMAL ERROR: ${error}`);
      throw new NotFoundException(`Error find animal: ${error}`);
    }
  }

  async findAll(
    page: number,
    perPage: number,
    species?: Species,
    status?: Adopted,
    search?: string,
  ): Promise<AnimalResponse[]> {
    try {
      const animals = await this.model.animal.findMany({
        where: {
          adopted: status,
          species: species,
          OR: [{ name: { contains: search } }, { breed: { contains: search } }],
        },
        skip: (page - 1) * perPage,
        take: perPage,
        include: {
          photosAnimal: true,
        },
      });

      return animals.map((animal) => ({
        id: animal.id,
        name: animal.name,
        species: animal.species,
        breed: animal.breed,
        age: animal.age,
        size: animal.size,
        description: animal.description,
        gender: animal.gender,
        adopted: animal.adopted,
        createdAt: animal.createdAt,
        updatedAt: animal.updatedAt,
        photosAnimal: animal.photosAnimal,
      }));
    } catch (error) {
      console.log(`FIND ALL ANIMALS ERROR: ${error}`);
      throw new NotFoundException(`Error find all animals: ${error}`);
    }
  }
}
