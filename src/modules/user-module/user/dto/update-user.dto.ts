import { ApiProperty } from "@nestjs/swagger";

export class UpdateUserDto {
    @ApiProperty({
        type: String,
        example: 'John Doe'
    })
    name?: string;

    @ApiProperty({
        type: String,
        example: 'password'
    })
    password?: string;
}

export class UpdateUserPlanDto {
    @ApiProperty({
        type: Boolean,
        example: true
    })
    active: boolean;
}