import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../core/database/prisma.service';
import { CreateBranchDto, UpdateBranchDto } from './dto/create.dto';
import { AuthUser, checkBranchAccess } from '../../common/utils/check-branch';
import { Status } from '../../generated/prisma/enums';

@Injectable()
export class BranchesService {
    constructor(private prisma: PrismaService){}
     private async findActive(id: number, user: AuthUser) {
        const branch = await this.prisma.branch.findFirst({
            where: { id, status: { not: Status.inactive } }
        })
        if (!branch) {
            throw new NotFoundException("Branch not found")
        }
        await checkBranchAccess(this.prisma, user, branch.id)
        return branch
    }

    async getMyBranches(user: {center_id:number}){
        let branches=await this.prisma.branch.findMany({
            where:{
                center_id: user.center_id,
                status: "active"
            }
        })

        return {
            success: true,
            data: branches
        }
    }

    async createBranch(payload:CreateBranchDto, user:{center_id:number}){
        let existBranch=await this.prisma.branch.findFirst({
            where:{
                OR: [
                    {phone: payload.phone},
                    {name: payload.name}
                ]
            }
        })

        if(existBranch){
            throw new ConflictException("Branch already exists")
        }
        await this.prisma.branch.create({
            data:{
                name: payload.name,
                phone: payload.phone,
                addres: payload.addres,
                center_id: user.center_id
            }
        })


        return {
            success: true,
            message: "Branch created!"
        }
    }

     async getOne(id: number, user: AuthUser) {
        return { success: true, data: await this.findActive(id, user) }
    }

    async update(id: number, payload: UpdateBranchDto, user: AuthUser) {
        await this.findActive(id, user)
        await this.prisma.branch.update({ where: { id }, data: payload })
        return { success: true, message: "Branch updated" }
    }

    async remove(id: number, user: AuthUser) {
        await this.findActive(id, user)
        await this.prisma.branch.update({ where: { id }, data: { status: Status.inactive } })
        return { success: true, message: "Branch deleted" }
    }
}
