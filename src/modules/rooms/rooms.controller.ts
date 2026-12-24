import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, Put, Req, UseGuards } from '@nestjs/common';
import { RoomsService } from './rooms.service';
import { CreateRoomDto, UpdateRoomDto } from './dto/create.room.dto';
import { ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { Roles } from '../../generated/prisma/enums';
import { RoleGuard } from '../../common/guards/role-guard';
import { AuthGuard } from '../../common/guards/auth-guard';
import { RolesGuard } from '../../common/decorators/roles';

@ApiBearerAuth()
@Controller('rooms')
export class RoomsController {
    constructor(private readonly roomService: RoomsService) { }

    @ApiOperation({
        summary: `${Roles.creator}, ${Roles.admin}`
    })
    @UseGuards(AuthGuard, RoleGuard)
    @RolesGuard(Roles.admin, Roles.creator)
    @Get(":branchId")
    getRooms(
        @Param("branchId", ParseIntPipe) id:number,
        @Req() req: Request & { user: any }
    ) { 
        return this.roomService.getRooms(id,req["user"])
    }

    @ApiOperation({
        summary: `${Roles.creator}, ${Roles.admin}`
    })
    @UseGuards(AuthGuard, RoleGuard)
    @RolesGuard(Roles.admin, Roles.creator)
    @Post()
    createRoom(
        @Body() payload: CreateRoomDto,
        @Req() req: Request & { user: any }
    ) {
        return this.roomService.createRoom(payload, req["user"])
    }

      @ApiOperation({ summary: `${Roles.creator}, ${Roles.admin}` })
    @UseGuards(AuthGuard, RoleGuard)
    @RolesGuard(Roles.creator, Roles.admin)
    @Get('one/:id')
    getOne(@Param('id', ParseIntPipe) id: number, @Req() req: Request & { user: any }) {
        return this.roomService.getOne(id, req['user'])
    }

    @ApiOperation({ summary: `${Roles.creator}, ${Roles.admin}` })
    @UseGuards(AuthGuard, RoleGuard)
    @RolesGuard(Roles.creator, Roles.admin)
    @Put(':id')
    update(@Param('id', ParseIntPipe) id: number, @Body() payload: UpdateRoomDto, @Req() req: Request & { user: any }) {
        return this.roomService.update(id, payload, req['user'])
    }

    @ApiOperation({ summary: `${Roles.creator}, ${Roles.admin}` })
    @UseGuards(AuthGuard, RoleGuard)
    @RolesGuard(Roles.creator, Roles.admin)
    @Delete(':id')
    remove(@Param('id', ParseIntPipe) id: number, @Req() req: Request & { user: any }) {
        return this.roomService.remove(id, req['user'])
    }

}
