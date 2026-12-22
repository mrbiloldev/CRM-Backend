import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../core/database/prisma.service';
import { Roles } from '../../generated/prisma/enums';
import { CreateAdminDto } from './dto/create.admin.dto';
import argon from "argon2"

@Injectable()
export class AdminsService {
    constructor(private prisma: PrismaService) { }

    private async checkBranch(user: { branch_id: number, center_id: number, role: Roles }, branch_id: number) {
        let existBranch = await this.prisma.branch.findFirst({
            where: {
                id: branch_id
            }
        })

        if (!existBranch) {
            throw new NotFoundException("Branch not found with this branchId")
        }

        if (user.role == Roles.admin && user.branch_id != branch_id) {
            throw new ForbiddenException("You do not have permission for this branch")
        }

        if (user.role == Roles.creator) {
            let existBranches = await this.prisma.branch.findMany({
                where: {
                    center_id: user.center_id
                },
                select: {
                    id: true
                }
            })
            let branchIds = existBranches.map(branch => branch.id)
            if (!branchIds.includes(branch_id)) {
                throw new ForbiddenException("You do not have permission for this branch")
            }
        }
    }


    async getAllAdmins() {
        let admins = await this.prisma.user.findMany({
            where: {
                role: Roles.admin
            },
            select:{
                id: true,
                fullname: true,
                phone: true,
                email:true,
                branch_id: true,
                role: true,
                birth_date: true,
                gender: true,
                password: true,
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

        await this.checkBranch(user, payload.branch_id)

        await this.prisma.user.create({
            data: {
                fullname: payload.fullname,
                phone: payload.phone,
                email: payload.email,
                role: payload.role,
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
}
