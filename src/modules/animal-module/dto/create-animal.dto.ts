import { ApiProperty } from '@nestjs/swagger';
import { Adopted, Gender, Size, Species, UserType } from '@prisma/client';
import { PhotosAnimalDto } from './response-animal.dto';

export class CreateAnimalDto {
  @ApiProperty({
    type: String,
    required: true,
    example: 'John Doe',
  })
  name: string;

  @ApiProperty({
    enum: Species,
    required: true,
    example: Species.DOG,
  })
  species: Species;

  @ApiProperty({
    type: String,
    required: true,
    example: 'Golden Retriever',
  })
  breed: string;

  @ApiProperty({
    type: Number,
    required: true,
    example: 3,
  })
  age: number;

  @ApiProperty({
    enum: Size,
    required: true,
    example: Size.MEDIUM,
  })
  size: Size;

  @ApiProperty({
    type: String,
    required: true,
    example: 'Friendly and energetic dog looking for a loving home.',
  })
  description: string;

  @ApiProperty({
    enum: Gender,
    required: true,
    example: Gender.MALE,
  })
  gender: Gender;

  @ApiProperty({
    enum: Adopted,
    required: true,
    example: Adopted.AVAILABLE,
  })
  adopted: Adopted;

  @ApiProperty({
    type: Boolean,
    required: true,
    example: false,
  })
  asChip: boolean;

  @ApiProperty({
    type: Boolean,
    required: true,
    example: true,
  })
  vaccinated: boolean;

  @ApiProperty({
    type: PhotosAnimalDto,
    isArray: true,
  })
  photosAnimal: PhotosAnimalDto[];
}
