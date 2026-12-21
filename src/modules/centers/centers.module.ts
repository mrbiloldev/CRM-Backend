import { Module } from '@nestjs/common';
import { CentersService } from './centers.service';
import { CentersController } from './centers.controller';
import { PrismaModule } from '../../core/database/prisma.module';

@Module({
  providers: [CentersService],
  controllers: [CentersController]
})
export class CentersModule {}
