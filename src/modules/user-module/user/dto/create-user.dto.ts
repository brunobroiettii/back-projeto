import { ApiProperty } from "@nestjs/swagger";
import { UserType } from "@prisma/client";

export class CreateUserDto {
    @ApiProperty({
        type: String,
        required: true,
        example: 'John Doe'
    })
    name: string;

    @ApiProperty({
        type: String,
        required: true,
        example: 'test@example.com'
    })
    email: string;

    @ApiProperty({
        type: String,
        required: true,
        example: 'password'
    })
    password: string;

    @ApiProperty({
        type: String,
        required: true,
        example: '12345678901'
    })
    document: string;

    @ApiProperty({
        type: String,
        required: true,
        example: '11999999999'
    })
    phone: string;

    @ApiProperty({
        type: String,
        required: true,
        example: '12345678'
    })
    zipCode: string;

    @ApiProperty({
        type: String,
        required: true,
        example: 'BR'
    })
    country: string;

    @ApiProperty({
        type: String,
        required: true,
        example: 'SP'
    })
    state: string;
    
    @ApiProperty({
        type: String,
        required: true,
        example: 'São Paulo'
    })
    city: string;

    @ApiProperty({
        type: String,
        required: true,
        example: 'Av. Paulista'
    })
    street: string;

    @ApiProperty({
        type: String,
        required: true,
        example: '1000'
    })
    number: string;

    @ApiProperty({
        type: String,
        required: true,
        example: 'Bela Vista'
    })
    neighborhood: string;

    @ApiProperty({
        type: String,
        required: false,
        example: 'Apt 101'
    })
    complement?: string;

    @ApiProperty({
        type: String,
        required: false,
        example: 'http://example.com/profile.jpg'
    })
    profileImage?: string;

    @ApiProperty({
        enum: UserType,
        required: false,
        example: UserType.USER
    })
    typeUser?: UserType;
}