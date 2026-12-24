import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, Put, UseGuards } from '@nestjs/common';
import { CentersService } from './centers.service';
import { CreateCenterDto, UpdateCenterDto } from './dto/create-center.dto';
import { ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { AuthGuard } from '../../common/guards/auth-guard';
import { RoleGuard } from '../../common/guards/role-guard';
import { RolesGuard } from '../../common/decorators/roles';
import { Roles } from '../../generated/prisma/enums';


@ApiBearerAuth()
@Controller('centers')
export class CentersController {
    constructor(private readonly centerService: CentersService){}

      @ApiOperation({
        summary:`${Roles.superadmin}`
    })
    @UseGuards(AuthGuard, RoleGuard)
    @RolesGuard(Roles.superadmin)
    @Get()
    getAllCenters(){
        return this.centerService.getAllCenters()
    }

    @ApiOperation({
        summary:`${Roles.superadmin}`
    })
    @UseGuards(AuthGuard, RoleGuard)
    @RolesGuard(Roles.superadmin)
    @Post()
    createCenter(@Body() payload:CreateCenterDto){
        this.centerService.createCenter(payload)
        return {
            succes: true,
            message: "Center created"
        }
    }

     @ApiOperation({ summary: `${Roles.superadmin}` })
    @UseGuards(AuthGuard, RoleGuard)
    @RolesGuard(Roles.superadmin)
    @Get(':id')
    getOne(@Param('id', ParseIntPipe) id: number) {
        return this.centerService.getOne(id)
    }

    @ApiOperation({ summary: `${Roles.superadmin}` })
    @UseGuards(AuthGuard, RoleGuard)
    @RolesGuard(Roles.superadmin)
    @Put(':id')
    update(@Param('id', ParseIntPipe) id: number, @Body() payload: UpdateCenterDto) {
        return this.centerService.update(id, payload)
    }

    @ApiOperation({ summary: `${Roles.superadmin}` })
    @UseGuards(AuthGuard, RoleGuard)
    @RolesGuard(Roles.superadmin)
    @Delete(':id')
    remove(@Param('id', ParseIntPipe) id: number) {
        return this.centerService.remove(id)
    }
}
