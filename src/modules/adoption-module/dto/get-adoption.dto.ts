import { ApiProperty, PartialType } from "@nestjs/swagger";
import { ResponseAdoptionsDto } from "./response-adoptions.dto";



export class AdoptionsResponse {
    @ApiProperty({
        type: () => [ResponseAdoptionsDto]
    })
    data: ResponseAdoptionsDto[];
}

export class AdoptionResponse extends PartialType(ResponseAdoptionsDto) {}