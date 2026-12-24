import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateCreatorDto, UpdateCreatorDto } from './dto/create.creator.dto';
import { PrismaService } from '../../core/database/prisma.service';
import { RedisService } from '../../common/redis/redis.service';
import argon from "argon2"
import { Status } from '../../generated/prisma/enums';

@Injectable()
export class CreatorsService {
    constructor(
        private prisma: PrismaService,
        private redisService: RedisService
    ) { }

     private async findActive(id: number) {
        const creator = await this.prisma.creator.findFirst({
            where: { id, status: { not: Status.inactive } },
            omit: { password: true }
        })
        if (!creator) {
            throw new NotFoundException("Creator not found")
        }
        return creator
    }

    async getAllCreators(){
        let creators= await this.prisma.creator.findMany({
            select:{
                id: true,
                fullname: true,
                phone: true,
                email: true,
                created_at: true
            },
            orderBy:{
                created_at:"desc"
            }
        })
        return {
            success: true,
            data: creators
        }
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
            message: "Creator created"
        }
    }

     async getOne(id: number) {
        return { success: true, data: await this.findActive(id) }
    }

    async update(id: number, payload: UpdateCreatorDto) {
        await this.findActive(id)
        await this.prisma.creator.update({ where: { id }, data: { ...payload, password: payload.password ? await argon.hash(payload.password) : undefined } })
        return { success: true, message: "Creator updated" }
    }

    async remove(id: number) {
        await this.findActive(id)
        await this.prisma.creator.update({ where: { id }, data: { status: Status.inactive } })
        return { success: true, message: "Creator deleted" }
    }

}
