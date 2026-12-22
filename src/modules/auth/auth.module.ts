import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { EmailModule } from '../../email/email.module';
import { EmailService } from '../../email/email.service';
import { JwtModule } from '@nestjs/jwt';

@Module({
  imports: [EmailModule, JwtModule.register({
    global: true, 
    secret: process.env.JWT_SECRET,
    signOptions:{
      expiresIn:"30m"
    }
  })],
  controllers: [AuthController],
  providers: [AuthService, EmailService]
})
export class AuthModule { }
