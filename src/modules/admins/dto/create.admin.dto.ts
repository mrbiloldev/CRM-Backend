import { ApiProperty } from "@nestjs/swagger"
import { Gender, Roles } from "../../../generated/prisma/enums"
import { IsDateString, IsEmail, IsEnum, IsMobilePhone, IsNumber, IsString } from "class-validator"
import {Type} from "class-transformer" 

export class CreateAdminDto{
    @ApiProperty({example:"Ali"})
    @IsString()
    fullname: string

    @ApiProperty({example:"+998901234567"})
    @IsMobilePhone("uz-UZ")
    phone: string

    @ApiProperty({example:"ali@gmail.com"})
    @IsEmail()
    email: string

    @ApiProperty()
    @IsEnum(Roles)
    role: Roles

    @ApiProperty({example:"2000-10-10"})
    @IsDateString()
    birth_date: string

    @ApiProperty()
    @IsEnum(Gender)
    gender: Gender

    @ApiProperty({example:"1234567"})
    @IsString()
    password: string

    @ApiProperty()
    @Type(()=>Number)
    @IsNumber()
    branch_id: number
}