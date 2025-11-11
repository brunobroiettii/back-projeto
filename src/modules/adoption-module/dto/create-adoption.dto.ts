import { ApiProperty } from '@nestjs/swagger';

export class CreateAdoptionDto {
  @ApiProperty({
    type: String,
    required: true,
    example: 'xxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx',
  })
  animalId: string;

  @ApiProperty({
    type: String,
    required: true,
    example: '12345678',
  })
  zipCode: string;

  @ApiProperty({
    type: String,
    required: true,
    example: 'BR',
  })
  country: string;

  @ApiProperty({
    type: String,
    required: true,
    example: 'São Paulo',
  })
  city: string;

  @ApiProperty({
    type: String,
    required: true,
    example: 'Av. Paulista',
  })
  street: string;
  
  @ApiProperty({
    type: String,
    required: true,
    example: 'São Paulo',
  })
  state: string;

  @ApiProperty({
    type: String,
    required: true,
    example: '1000',
  })
  number: string;

  @ApiProperty({
    type: String,
    required: true,
    example: 'Bela Vista',
  })
  neighborhood: string;

  @ApiProperty({
    type: String,
    required: false,
    example: 'Apt 101',
  })
  complement?: string;
}
