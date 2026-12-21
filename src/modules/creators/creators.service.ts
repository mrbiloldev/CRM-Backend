import { BadRequestException, Injectable } from '@nestjs/common';
import { CreateCreatorDto } from './dto/create.creator.dto';
import { PrismaService } from '../../core/database/prisma.service';
import { RedisService } from '../../common/redis/redis.service';
import argon from "argon2"

@Injectable()
export class CreatorsService {
    constructor(
        private prisma: PrismaService,
        private redisService: RedisService
    ) { }


    async getAllCreators(){
        return await this.prisma.creator.findMany()
    }

    async createCreator(payload: CreateCreatorDto) {
        let existOtp = await this.redisService.get(payload.email)

        console.log(Number(existOtp), payload.otp);
        
        if (Number(existOtp) != payload.otp) {
            throw new BadRequestException("OTP code wrong")
        }
        const hashPassword=await argon.hash(payload.password)

        await this.prisma.creator.create({
            data: {
                fullname: payload.fullname,
                phone: payload.phone,
                email: payload.email,
                password: hashPassword,
                center_id: payload.center_id
            }
        })

        return {
            succes: true,
            message: "Center created"
        }
    }
}
