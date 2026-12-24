import { ConflictException, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../core/database/prisma.service';
import { CreateCourseDto, UpdateCourseDto } from './dto/create.dto';
import { Roles, Status } from '../../generated/prisma/enums';
import { AuthUser, checkBranchAccess } from '../../common/utils/check-branch';

@Injectable()
export class CourseService {
    constructor(private prisma: PrismaService) { }

     private async findActive(id: number, user: AuthUser) {
        const course = await this.prisma.course.findFirst({
            where: { id, status: { not: Status.inactive } }
        })
        if (!course) {
            throw new NotFoundException("Course not found")
        }
        await checkBranchAccess(this.prisma, user, course.branch_id)
        return course
    }

    async getCourses(branchId:number, user: { branch_id: number, center_id: number, role: Roles }){
        await checkBranchAccess(this.prisma,user,branchId)

        let courses=await this.prisma.course.findMany({
            where:{
                branch_id: branchId,
                status: Status.active
            }
        })

        return {
            success: true,
            data: courses
        }
    }

    async create(payload: CreateCourseDto, user: { branch_id: number, center_id: number, role: Roles }) {

        await checkBranchAccess(this.prisma,user,payload.branch_id)

        let existCourse=await this.prisma.course.findFirst({
            where:{
                name:payload.name,
                branch_id: payload.branch_id
            }
        })

        if(existCourse){
            throw new ConflictException("This course already exists at this branch")
        }

        await this.prisma.course.create({
            data: {
                name: payload.name,
                branch_id: payload.branch_id,
                duration_hours: payload.duration_hours,
                duration_month: payload.duration_month,
                price: payload.price,
                description: payload.description
            }
        })

        return {
            success: true,
            message: "Course created"
        }
    }


     async getOne(id: number, user: AuthUser) {
        return { success: true, data: await this.findActive(id, user) }
    }

    async update(id: number, payload: UpdateCourseDto, user: AuthUser) {
        await this.findActive(id, user)
        await this.prisma.course.update({ where: { id }, data: payload })
        return { success: true, message: "Course updated" }
    }

    async remove(id: number, user: AuthUser) {
        await this.findActive(id, user)
        await this.prisma.course.update({ where: { id }, data: { status: Status.inactive } })
        return { success: true, message: "Course deleted" }
    }


}