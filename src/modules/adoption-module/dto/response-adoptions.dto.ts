import { ApiProperty } from '@nestjs/swagger';
import { Adopted, Gender, Size, Species } from '@prisma/client';
import { ResponseAnimalDto } from 'src/modules/animal-module/dto/response-animal.dto';
import { ResponseUserDto } from 'src/modules/user-module/user/dto/response-user.dto';

export class PhotosAnimalDto {
  @ApiProperty({
    type: String,
    example: 'https://example.com/photo.jpg',
  })
  url: string;
}

export class Extends {
  @ApiProperty({
    type: ResponseUserDto,
  })
  user: ResponseUserDto;

  @ApiProperty({
    type: ResponseAnimalDto,
  })
  animal: ResponseAnimalDto;

  @ApiProperty({
    type: ResponseUserDto,
  })
  adopter: ResponseUserDto;
}

export class ResponseAdoptionsDto extends Extends {
  @ApiProperty({
    type: String,
    example: '000000a0-000a-000a-a00a-a0000a0000aa',
  })
  id: string;

  @ApiProperty({
    type: String,
    example: 'John Doe',
  })
  name: string;

  @ApiProperty({
    type: String,
    example: '12345678',
  })
  zipCode: string;

  @ApiProperty({
    type: String,
    example: 'São Paulo',
  })
  city: string;

  @ApiProperty({
    type: String,
    example: 'SP',
  })
  state: string;

  @ApiProperty({
    type: String,
    example: 'BR',
  })
  country: string;

  @ApiProperty({
    type: String,
    example: 'Rua das Flores',
  })
  street: string;

  @ApiProperty({
    type: String,
    example: '123',
  })
  number: string;

  @ApiProperty({
    type: String,
    example: 'Bela Vista',
  })
  neighborhood: string;

  @ApiProperty({
    type: String,
    example: 'Apt 101',
  })
  complement?: string;

  @ApiProperty({
    type: Boolean,
  })
  adopted: boolean;

  @ApiProperty({
    type: Date,
  })
  adoptedAt?: Date;

  @ApiProperty({
    type: Date,
  })
  createdAt: Date;

  @ApiProperty({
    type: Date,
  })
  updatedAt: Date;
}
