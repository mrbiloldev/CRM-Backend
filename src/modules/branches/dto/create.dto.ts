import { ApiProperty, OmitType, PartialType } from "@nestjs/swagger"
import { IsPhoneNumber, IsString, MinLength } from "class-validator"

export class CreateBranchDto {
    @ApiProperty()
    @IsString()
    @MinLength(3)
    name: string

    @ApiProperty()
    @IsPhoneNumber("UZ")
    phone: string

    @ApiProperty()
    @IsString()
    addres: string

    @ApiProperty()
    center_id: number
}


export class UpdateBranchDto extends PartialType(OmitType(CreateBranchDto, ['center_id'] as const)) {}