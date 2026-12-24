import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../core/database/prisma.service';
import { CreateGroupDto, UpdateGroupDto } from './dto/create.group.dto';
import { AuthUser, checkBranchAccess } from '../../common/utils/check-branch';
import { Status } from '../../generated/prisma/enums';

@Injectable()
export class GroupsService {
    constructor(private prisma: PrismaService){}
     private async findActive(id: number, user: AuthUser) {
        const group = await this.prisma.group.findFirst({
            where: { id, status: { not: Status.inactive } }
        })
        if (!group) {
            throw new NotFoundException("Group not found")
        }
        await checkBranchAccess(this.prisma, user, group.branch_id)
        return group
    }

    async createGroup(payload: CreateGroupDto, user: any){
        await this.prisma.group.create({
            data: {
                name: payload.name,
                course_id: payload.course_id,
                room_id: payload.room_id,
                week_days: payload.week_days,
                start_time: payload.start_time,
                start_date: new Date(payload.start_date),
                branch_id: user.branch_id
            }
        })

        return {
            success: true,
            message: "Group created"
        }
    }

     async getOne(id: number, user: AuthUser) {
        return { success: true, data: await this.findActive(id, user) }
    }

    async update(id: number, payload: UpdateGroupDto, user: AuthUser) {
        const group = await this.findActive(id, user)

        const where = (itemId: number) => ({ id: itemId, branch_id: group.branch_id, status: Status.active })
        if (payload.course_id !== undefined && !await this.prisma.course.findFirst({ where: where(payload.course_id) })) {
            throw new NotFoundException("Course not found in this branch")
        }
        if (payload.room_id !== undefined && !await this.prisma.room.findFirst({ where: where(payload.room_id) })) {
            throw new NotFoundException("Room not found in this branch")
        }

        await this.prisma.group.update({
            where: { id },
            data: { ...payload, start_date: payload.start_date ? new Date(payload.start_date) : undefined }
        })
        return { success: true, message: "Group updated" }
    }

    async remove(id: number, user: AuthUser) {
        await this.findActive(id, user)
        await this.prisma.group.update({ where: { id }, data: { status: Status.inactive } })
        return { success: true, message: "Group deleted" }
    }
}
