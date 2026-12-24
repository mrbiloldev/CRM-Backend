import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../core/database/prisma.service';
import { CreateRoomDto, UpdateRoomDto } from './dto/create.room.dto';
import { Roles, Status } from '../../generated/prisma/enums';
import { AuthUser, checkBranchAccess } from '../../common/utils/check-branch';

@Injectable()
export class RoomsService {
    constructor(private prisma: PrismaService) { }

      private async findActive(id: number, user: AuthUser) {
        const room = await this.prisma.room.findFirst({
            where: { id, status: { not: Status.inactive } }
        })
        if (!room) {
            throw new NotFoundException("Room not found")
        }
        await checkBranchAccess(this.prisma, user, room.branch_id)
        return room
    }

    async getRooms(branchId: number, user:{ branch_id: number, center_id: number, role: Roles }){
        await checkBranchAccess(this.prisma, user, branchId)

        let rooms=await this.prisma.room.findMany({
            where:{
                branch_id: branchId,
                status: Status.active
            },
            select:{
                id:true,
                name: true,
                capacity: true
            }
        })

        return {
            success: true,
            data:rooms
        }
    }


    async createRoom(payload: CreateRoomDto, user: { branch_id: number, center_id: number, role: Roles }) {
      await checkBranchAccess(this.prisma, user, payload.branch_id)

        let existRoom = await this.prisma.room.findFirst({
            where: {
                name: payload.name,
                branch_id: payload.branch_id
            }
        })

        if (existRoom) {
            throw new ForbiddenException("Room already exists with this name")
        }

        await this.prisma.room.create({
            data: {
                name: payload.name,
                branch_id: payload.branch_id,
                capacity: payload.capacity
            }
        })

        return {
            success: true,
            message: "Room created"
        }

    }

      async getOne(id: number, user: AuthUser) {
        return { success: true, data: await this.findActive(id, user) }
    }

    async update(id: number, payload: UpdateRoomDto, user: AuthUser) {
        await this.findActive(id, user)
        await this.prisma.room.update({ where: { id }, data: payload })
        return { success: true, message: "Room updated" }
    }

    async remove(id: number, user: AuthUser) {
        await this.findActive(id, user)
        await this.prisma.room.update({ where: { id }, data: { status: Status.inactive } })
        return { success: true, message: "Room deleted" }
    }

}
