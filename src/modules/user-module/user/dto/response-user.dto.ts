import { ApiProperty } from '@nestjs/swagger';

export class ResponseUserDto {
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
    example: 'teste@example.com',
  })
  email: string;

  @ApiProperty({
    type: String,
    example: '12345678901',
  })
  document: string;

  @ApiProperty({
    type: String,
    example: '11999999999',
  })
  phone: string;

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
    example: 'http://example.com/profile.jpg',
  })
  profileImage?: string;

  @ApiProperty({
    type: String,
    example: 'Apt 101',
  })
  complement?: string;

  @ApiProperty({
    type: Date,
  })
  createdAt?: Date;

  @ApiProperty({
    type: Date,
  })
  updatedAt?: Date;

  @ApiProperty({
    type: Date,
  })
  deletedAt?: Date;

  @ApiProperty({
    type: Boolean,
  })
  active: Boolean;
}
