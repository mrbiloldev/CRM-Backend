import { ConflictException, Injectable } from '@nestjs/common';
import { CreateCenterDto } from './dto/create-center.dto';
import { PrismaService } from '../../core/database/prisma.service';

@Injectable()
export class CentersService {
    constructor(private prisma: PrismaService){}

    async getAllCenters(){
        let centers= await this.prisma.center.findMany()
        return {
            success: true,
            data: centers
        }
    }

    async createCenter(payload: CreateCenterDto){
        let existCenter=await this.prisma.center.findFirst({
            where:{
                name: payload.name

            }
        })
        if(existCenter){
            throw new ConflictException("Center name already existed")
        }
        await this.prisma.center.create({
            data:payload
        })

        return{
            succes: true,
            message: "Center Created"
        }
    }
}
