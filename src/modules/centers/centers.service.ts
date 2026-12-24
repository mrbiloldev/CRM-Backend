import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateCenterDto, UpdateCenterDto } from './dto/create-center.dto';
import { PrismaService } from '../../core/database/prisma.service';
import { Status } from '../../generated/prisma/enums';

@Injectable()
export class CentersService {
    constructor(private prisma: PrismaService){}
    private async findActive(id: number) {
        const center = await this.prisma.center.findFirst({
            where: { id, status: { not: Status.inactive } }
        })
        if (!center) {
            throw new NotFoundException("Center not found")
        }
        return center
    }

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

     async getOne(id: number) {
        return { success: true, data: await this.findActive(id) }
    }

    async update(id: number, payload: UpdateCenterDto) {
        await this.findActive(id)
        await this.prisma.center.update({ where: { id }, data: payload })
        return { success: true, message: "Center updated" }
    }

    async remove(id: number) {
        await this.findActive(id)
        await this.prisma.center.update({ where: { id }, data: { status: Status.inactive } })
        return { success: true, message: "Center deleted" }
    }




}
