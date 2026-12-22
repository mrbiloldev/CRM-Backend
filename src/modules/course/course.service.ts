import { ConflictException, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../core/database/prisma.service';
import { CreateCourseDto } from './dto/create.dto';
import { Roles, Status } from '../../generated/prisma/enums';

@Injectable()
export class CourseService {
    constructor(private prisma: PrismaService) { }

    private async checkBranch(user:{branch_id:number, center_id:number, role: Roles},branch_id:number){
          let existBranch=await this.prisma.branch.findFirst({
            where: {
                id: branch_id
            }
        })

        if(!existBranch){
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
            let branchIds=existBranches.map(branch=>branch.id)
            if (!branchIds.includes(branch_id)) {
                throw new ForbiddenException("You do not have permission for this branch")
            }
        }
    }

    async getCourses(branchId:number, user: { branch_id: number, center_id: number, role: Roles }){
        await this.checkBranch(user,branchId)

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

        await this.checkBranch(user,payload.branch_id)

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

}