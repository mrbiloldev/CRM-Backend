import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, Put, Req, UseGuards } from '@nestjs/common';
import { BranchesService } from './branches.service';
import { CreateBranchDto, UpdateBranchDto } from './dto/create.dto';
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
    getMyBranches(@Req() req: Request) {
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

    @ApiOperation({ summary: `${Roles.creator}, ${Roles.admin}` })
    @UseGuards(AuthGuard, RoleGuard)
    @RolesGuard(Roles.creator, Roles.admin)
    @Get(':id')
    getOne(
        @Param('id', ParseIntPipe) id: number,
        @Req() req: Request & { user: any }
    ) {
        return this.branchService.getOne(id, req['user'])
    }

    @ApiOperation({ summary: `${Roles.creator}, ${Roles.admin}` })
    @UseGuards(AuthGuard, RoleGuard)
    @RolesGuard(Roles.creator, Roles.admin)
    @Put(':id')
    update(
        @Param('id', ParseIntPipe) id: number,
        @Body() payload: UpdateBranchDto,
        @Req() req: Request & { user: any }
    ) {
        return this.branchService.update(id, payload, req['user'])
    }

    @ApiOperation({ summary: `${Roles.creator}, ${Roles.admin}` })
    @UseGuards(AuthGuard, RoleGuard)
    @RolesGuard(Roles.creator, Roles.admin)
    @Delete(':id')
    remove(
        @Param('id', ParseIntPipe) id: number, 
        @Req() req: Request & { user: any }
    ) {
        return this.branchService.remove(id, req['user'])
    }
}
