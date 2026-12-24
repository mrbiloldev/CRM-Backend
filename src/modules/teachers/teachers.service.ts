import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../core/database/prisma.service';
import { CreateTecaherDto, UpdateTeacherDto } from './dto/create.teacher.dto';
import argon from "argon2"
import { Roles, Status } from '../../generated/prisma/enums';
import { AuthUser, checkBranchAccess } from '../../common/utils/check-branch';
@Injectable()
export class TeachersService {
    constructor(private prisma: PrismaService) { }

    private async findUser(id: number, user: AuthUser) {
        const found = await this.prisma.user.findFirst({
            where: { id, role: Roles.teacher, status: { not: Status.inactive } },
            omit: { password: true }
        })
        if (!found) {
            throw new NotFoundException("Teacher not found")
        }
        await checkBranchAccess(this.prisma, user, found.branch_id)
        return found
    }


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

    async getAllTeachers(user: AuthUser) {
        let teachers = await this.prisma.user.findMany({
            where: {
                role: Roles.teacher,
                status: { not: Status.inactive },
                ...(user.role === Roles.admin ? { branch_id: user.branch_id } : { branch: { center_id: user.center_id } })
            }
        })

        return {
            success: true,
            data: teachers
        }
    }


    async createTeacher(payload: CreateTecaherDto, user: any, filename?: string) {

        await this.prisma.user.create({
            data: {
                fullname: payload.fullname,
                phone: payload.phone,
                email: payload.email,
                role: Roles.teacher,
                birth_date: new Date(payload.birth_date),
                gender: payload.gender,
                password: await argon.hash(payload.password),
                photo: filename ?? null,
                branch_id: user.branch_id
            }
        })

        return {
            success: true,
            message: "Teacher created"
        }

    }


    async getOne(id: number, user: AuthUser) {
        return { success: true, data: await this.findUser(id, user) }
    }

    async update(id: number, payload: UpdateTeacherDto, user: AuthUser) {
        await this.findUser(id, user)
        await this.prisma.user.update({
            where: { id },
            data: {
                ...payload,
                birth_date: payload.birth_date ? new Date(payload.birth_date) : undefined,
                password: payload.password ? await argon.hash(payload.password) : undefined
            }
        })
        return { success: true, message: "Teacher updated" }
    }

    async remove(id: number, user: AuthUser) {
        await this.findUser(id, user)
        await this.prisma.user.update({ where: { id }, data: { status: Status.inactive } })
        return { success: true, message: "Teacher deleted" }
    }

}
