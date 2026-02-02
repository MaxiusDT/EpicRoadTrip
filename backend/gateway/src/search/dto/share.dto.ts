import {IsNotEmpty, IsString} from "class-validator";
import {ApiProperty} from "@nestjs/swagger";
import {CreateSearchDto} from "./create-search.dto";

export class ShareDto {
    @IsNotEmpty()
    @IsString()
    @ApiProperty({
        example: 'test@test.com',
        required: true,
    })
    mail: string

    @ApiProperty({example: CreateSearchDto})
    search: CreateSearchDto;
}