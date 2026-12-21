import { Module } from '@nestjs/common';
import { CreatorsController } from './creators.controller';
import { PrismaModule } from '../../core/database/prisma.module';
import { CreatorsService } from './creators.service';

@Module({
  controllers: [CreatorsController],
  providers: [CreatorsService]
})
export class CreatorsModule {}
