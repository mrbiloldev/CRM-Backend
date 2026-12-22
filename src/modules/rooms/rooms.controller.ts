import { Body, Controller, Get, Param, ParseIntPipe, Post, Req, UseGuards } from '@nestjs/common';
import { RoomsService } from './rooms.service';
import { CreateRoomDto } from './dto/create.room.dto';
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
}
