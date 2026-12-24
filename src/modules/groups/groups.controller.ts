import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, Put, Req, UseGuards } from '@nestjs/common';
import { GroupsService } from './groups.service';
import { CreateGroupDto, UpdateGroupDto } from './dto/create.group.dto';
import { ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { Roles } from '../../generated/prisma/enums';
import { AuthGuard } from '../../common/guards/auth-guard';
import { RoleGuard } from '../../common/guards/role-guard';
import { RolesGuard } from '../../common/decorators/roles';

@ApiBearerAuth()
@Controller('groups')
export class GroupsController {
    constructor(private readonly groupService: GroupsService) { }


    @ApiOperation({
        summary: `${Roles.admin}`
    })
    @UseGuards(AuthGuard, RoleGuard)
    @RolesGuard(Roles.admin)
    @Post()
    createGroup(
        @Body() payload: CreateGroupDto,
        @Req() req: Request & { user: any }
    ) {
        return this.groupService.createGroup(payload, req["user"])
    }

     @ApiOperation({ summary: `${Roles.creator}, ${Roles.admin}` })
    @UseGuards(AuthGuard, RoleGuard)
    @RolesGuard(Roles.creator, Roles.admin)
    @Get(':id')
    getOne(@Param('id', ParseIntPipe) id: number, @Req() req: Request & { user: any }) {
        return this.groupService.getOne(id, req['user'])
    }

    @ApiOperation({ summary: `${Roles.creator}, ${Roles.admin}` })
    @UseGuards(AuthGuard, RoleGuard)
    @RolesGuard(Roles.creator, Roles.admin)
    @Put(':id')
    update(@Param('id', ParseIntPipe) id: number, @Body() payload: UpdateGroupDto, @Req() req: Request & { user: any }) {
        return this.groupService.update(id, payload, req['user'])
    }

    @ApiOperation({ summary: `${Roles.creator}, ${Roles.admin}` })
    @UseGuards(AuthGuard, RoleGuard)
    @RolesGuard(Roles.creator, Roles.admin)
    @Delete(':id')
    remove(@Param('id', ParseIntPipe) id: number, @Req() req: Request & { user: any }) {
        return this.groupService.remove(id, req['user'])
    }
}
