import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../core/database/prisma.service';
import { Roles, Status } from '../../generated/prisma/enums';
import { CreateAdminDto } from './dto/create.admin.dto';
import argon from "argon2"
import { AuthUser, checkBranchAccess } from '../../common/utils/check-branch';
import { UpdateAdminDto } from './dto/update.admin.dto';

@Injectable()
export class AdminsService {
    constructor(private prisma: PrismaService) { }

    async getAllAdmins(user: AuthUser) {
        let admins = await this.prisma.user.findMany({
            where: {
                role: Roles.admin,
                status: { not: Status.inactive },
                ...(user.role === Roles.admin ? { branch_id: user.branch_id } : { branch: { center_id: user.center_id } })
            },
            select: {
                id: true,
                fullname: true,
                phone: true,
                email: true,
                branch_id: true,
                role: true,
                birth_date: true,
                gender: true,
                status: true,
                created_at: true,
                updated_at: true
            }
        })

        return {
            success: true,
            data: admins
        }
    }



    async createAdmin(payload: CreateAdminDto, user: any, filename: string) {

        await checkBranchAccess(this.prisma, user, payload.branch_id)

        await this.prisma.user.create({
            data: {
                fullname: payload.fullname,
                phone: payload.phone,
                email: payload.email,
                role: Roles.admin,
                birth_date: new Date(payload.birth_date),
                gender: payload.gender,
                password: await argon.hash(payload.password),
                photo: filename ?? null,
                branch_id: payload.branch_id
            }
        })

        return {
            success: true,
            message: "Admin created"
        }

    }

    private async findUser(id: number, user: AuthUser) {
        const found = await this.prisma.user.findFirst({
            where: { id, role: Roles.admin, status: { not: Status.inactive } },
            omit: { password: true }
        })
        if (!found) {
            throw new NotFoundException("Admin not found")
        }
        await checkBranchAccess(this.prisma, user, found.branch_id)
        return found
    }

    async getOne(id: number, user: AuthUser) {
        return { success: true, data: await this.findUser(id, user) }
    }

    async update(id: number, payload: UpdateAdminDto, user: AuthUser) {
        await this.findUser(id, user)
        if (payload.branch_id !== undefined) {
            await checkBranchAccess(this.prisma, user, payload.branch_id)
        }
        await this.prisma.user.update({
            where: { id },
            data: {
                ...payload,
                birth_date: payload.birth_date ? new Date(payload.birth_date) : undefined,
                password: payload.password ? await argon.hash(payload.password) : undefined
            }
        })
        return { success: true, message: "Admin updated" }
    }

    async remove(id: number, user: AuthUser) {
        await this.findUser(id, user)
        await this.prisma.user.update({ where: { id }, data: { status: Status.inactive } })
        return { success: true, message: "Admin deleted" }
    }

}
