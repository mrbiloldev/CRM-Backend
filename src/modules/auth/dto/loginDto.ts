import { ApiProperty } from "@nestjs/swagger"
import { IsPhoneNumber, IsString, MinLength } from "class-validator"

export class LoginDto{
    @ApiProperty({example: "+998907727372"})
    @IsPhoneNumber("UZ")
    phone: string

    @ApiProperty({example: "Salom12345@"})
    @IsString()
    @MinLength(6)
    password: string
}