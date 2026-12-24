import { ApiProperty, OmitType, PartialType } from "@nestjs/swagger";
import { IsNumber, IsString } from "class-validator";

export class CreateRoomDto {
    @ApiProperty()
    @IsString()
    name: string

     @ApiProperty()
    @IsNumber()
    branch_id:number

    @ApiProperty()
    @IsNumber()
    capacity: number
}

export class UpdateRoomDto extends PartialType(OmitType(CreateRoomDto, ['branch_id'] as const)) {}