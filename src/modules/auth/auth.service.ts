import { Injectable } from '@nestjs/common';
import { SendOtpDto } from './dto/sendOtpDto';
import { EmailService } from '../../email/email.service';
import { RedisService } from '../../common/redis/redis.service';
import { LoginDto } from './dto/loginDto';
import { PrismaService } from '../../core/database/prisma.service';

@Injectable()
export class AuthService {
    constructor(
        private emailService: EmailService,
        private redisService:RedisService,
        private prisma: PrismaService
    ){}

    async login(payload:LoginDto){
        await this.prisma.user.findFirst({
            
        })
    }

    sendOtp(payload: SendOtpDto){
        let generateOtp=Math.floor(Math.random()*100000)
        this.emailService.sendEmail(payload.email,generateOtp)

        this.redisService.set(payload.email, generateOtp)

        return {
            success: true,
            message:`OTP is sent to this ${payload.email}`
        }
    }
}
