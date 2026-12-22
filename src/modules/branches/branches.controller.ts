import { Body, Controller, Get, Param, ParseIntPipe, Post, Req, UseGuards } from '@nestjs/common';
import { BranchesService } from './branches.service';
import { CreateBranchDto } from './dto/create.dto';
import { ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { Roles } from '../../generated/prisma/enums';
import { AuthGuard } from '../../common/guards/auth-guard';
import { RoleGuard } from '../../common/guards/role-guard';
import { RolesGuard } from '../../common/decorators/roles';
import type { Request } from "express"

@ApiBearerAuth()
@Controller('branches')
export class BranchesController {
    constructor(private readonly branchService: BranchesService) { }

     @ApiOperation({
        summary: `${Roles.creator}, ${Roles.admin}`
    })
    @UseGuards(AuthGuard, RoleGuard)
    @RolesGuard(Roles.admin, Roles.creator)
    @Get("my")
    getMyBranches(@Req() req: Request){
        const authenticatedRequest = req as Request & {
            user: Parameters<BranchesService['getMyBranches']>[0]
        }
        return this.branchService.getMyBranches(authenticatedRequest.user)
    }

    @ApiOperation({
        summary: `${Roles.creator}, ${Roles.admin}`
    })
    @UseGuards(AuthGuard, RoleGuard)
    @RolesGuard(Roles.admin, Roles.creator)
    @Post()
    createBranch(
        @Body() payload: CreateBranchDto,
        @Req() req: Request
    ) {
        const authenticatedRequest = req as Request & {
            user: Parameters<BranchesService['createBranch']>[1]
        }
        return this.branchService.createBranch(payload, authenticatedRequest.user)
    }
}
