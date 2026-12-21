import { ApiProperty } from "@nestjs/swagger";
import { IsEmail, IsNumber } from "class-validator";

export class SendOtpDto {
    @ApiProperty()
    @IsEmail()
    email: string
}
