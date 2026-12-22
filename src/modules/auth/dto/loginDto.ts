import { ApiProperty } from "@nestjs/swagger"
import { IsNumber, IsPhoneNumber, MinLength } from "class-validator"

export class LoginDto{
    @ApiProperty()
    @IsPhoneNumber("UZ")
    phone: string

    @ApiProperty()
    @IsNumber()
    @MinLength(6)
    password: string
}