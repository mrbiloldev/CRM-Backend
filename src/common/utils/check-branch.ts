import { ForbiddenException, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../core/database/prisma.service';
import { Roles } from '../../generated/prisma/enums';

export type AuthUser = {id?: number, role: Roles, branch_id?: number, center_id?: number}

export async function checkBranchAccess(prisma: PrismaService, user: AuthUser, branchId: number) {
    const branch = await prisma.branch.findUnique({ where: { id: branchId } })

    if (!branch) {
        throw new NotFoundException("Branch not found")
    }
    if (user.role === Roles.admin && user.branch_id === branchId) return
    if (user.role === Roles.creator && user.center_id === branch.center_id) return

    throw new ForbiddenException("You dont have permission for this branch")
}
