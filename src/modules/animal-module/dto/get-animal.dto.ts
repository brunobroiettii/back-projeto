import { ApiProperty, PartialType } from "@nestjs/swagger";
import { ResponseAnimalDto } from "./response-animal.dto";


export class AnimalsResponse {
    @ApiProperty({
        type: () => [ResponseAnimalDto]
    })
    data: ResponseAnimalDto[];
}

export class AnimalResponse extends PartialType(ResponseAnimalDto) {}