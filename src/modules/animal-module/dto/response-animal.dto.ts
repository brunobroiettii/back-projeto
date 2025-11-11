import { ApiProperty } from "@nestjs/swagger";
import { Adopted, Gender, Size, Species } from "@prisma/client";


export class PhotosAnimalDto {
    @ApiProperty({
        type: String,
        example: 'https://example.com/photo.jpg'
    })
    url: string;
}

export class ResponseAnimalDto {
    @ApiProperty({
        type: String,
        example: '000000a0-000a-000a-a00a-a0000a0000aa'
    })
    id: string;

    @ApiProperty({
        type: String,
        example: 'John Doe'
    })
    name: string;

    @ApiProperty({
        enum: Species,
        example: Species.DOG
    })
    species: Species;

    @ApiProperty({
        type: String,
        example: 'Golden Retriever'
    })
    breed: string;

    @ApiProperty({
        type: Number,
        example: 3
    })
    age: number;

    @ApiProperty({
        enum: Size,
        example: Size.MEDIUM
    })
    size: Size;

    @ApiProperty({
        type: String,
        example: 'Friendly and energetic dog looking for a loving home.'
    })
    description: string;

    @ApiProperty({
        enum: Gender,
        example: Gender.MALE,
    })
    gender: Gender

    @ApiProperty({
        enum: Adopted,
        example: Adopted.AVAILABLE,
    })
    adopted: Adopted;

    @ApiProperty({
        type: Boolean,
        example: false,
    })
    asChip: boolean;

    @ApiProperty({
        type: Boolean,
        example: true,
    })
    vaccinated: boolean;

    @ApiProperty({
        type: PhotosAnimalDto,
        isArray: true,
    })
    photosAnimal: PhotosAnimalDto[];

    @ApiProperty({
        type: Date,
    })
    createdAt: Date;

    @ApiProperty({
        type: Date,
    })
    updatedAt: Date;

        
}