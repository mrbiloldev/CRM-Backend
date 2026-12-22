import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { EmailModule } from './email/email.module';
import { CentersModule } from './modules/centers/centers.module';
import { CreatorsController } from './modules/creators/creators.controller';
import { CreatorsModule } from './modules/creators/creators.module';
import { PrismaModule } from './core/database/prisma.module';
import { AuthModule } from './modules/auth/auth.module';
import { RedisModule } from './common/redis/redis.module';
import { SeederModule } from './core/seed/seeder.module';
import { BranchesModule } from './modules/branches/branches.module';
import { CourseModule } from './modules/course/course.module';
import { RoomsModule } from './modules/rooms/rooms.module';
import { TeachersModule } from './modules/teachers/teachers.module';
import { AdminsModule } from './modules/admins/admins.module';
import { GroupsModule } from './modules/groups/groups.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true, envFilePath: '.env' }),
    AuthModule,
    PrismaModule,
    EmailModule,
    CentersModule,
    CreatorsModule,
    RedisModule,
    SeederModule,
    BranchesModule,
    CourseModule,
    RoomsModule,
    TeachersModule,
    AdminsModule,
    GroupsModule
  ]
})
export class AppModule { }
