import { IsArray, IsDateString, IsEnum, IsNumber, IsString } from "class-validator"
import { WeekDays } from "../../../generated/prisma/enums"
import { ApiProperty, PartialType } from "@nestjs/swagger"

export class CreateGroupDto{
    @ApiProperty()
    @IsString()
    name: string

    @ApiProperty()
    @IsNumber()
    course_id: number

    @ApiProperty()
    @IsNumber()
    room_id: number

    @ApiProperty({
        enum: WeekDays,
        isArray: true,
    })
    @IsArray()
    @IsEnum(WeekDays, {each: true})
    week_days:  WeekDays[]

    @ApiProperty()
    @IsString()
    start_time: string

    @ApiProperty()
    @IsDateString()
    start_date: string
}

export class UpdateGroupDto extends PartialType(CreateGroupDto) {}