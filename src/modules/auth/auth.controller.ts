import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { SendOtpDto } from './dto/sendOtpDto';

@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService){}

    @Post("send-otp")
    sendOtp(@Body() payload: SendOtpDto){
        return this.authService.sendOtp(payload)
    }
}
