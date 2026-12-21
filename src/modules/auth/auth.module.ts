import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { EmailModule } from '../../email/email.module';
import { EmailService } from '../../email/email.service';

@Module({
  imports:[EmailModule],
  controllers: [AuthController],
  providers: [AuthService, EmailService]
})
export class AuthModule {}
