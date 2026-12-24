import { ApiProperty, PartialType } from "@nestjs/swagger"
import {IsString} from "class-validator"

export class CreateCenterDto{
    @ApiProperty()
    @IsString()
    name: string
}
export class UpdateCenterDto extends PartialType(CreateCenterDto) {}