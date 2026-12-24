import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, Put, UseGuards } from '@nestjs/common';
import { CreateCreatorDto, UpdateCreatorDto } from './dto/create.creator.dto';
import { CreatorsService } from './creators.service';
import { ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { Roles } from '../../generated/prisma/enums';
import { AuthGuard } from '../../common/guards/auth-guard';
import { RoleGuard } from '../../common/guards/role-guard';
import { RolesGuard } from '../../common/decorators/roles';

@ApiBearerAuth()
@Controller('creators')
export class CreatorsController {
    constructor(private readonly creatorService: CreatorsService) { }

    @ApiOperation({
        summary: `${Roles.superadmin}`
    })
    @UseGuards(AuthGuard, RoleGuard)
    @RolesGuard(Roles.superadmin)
    @Get()
    getAllCreators() {
        return this.creatorService.getAllCreators()
    }

    @ApiOperation({
        summary: `${Roles.superadmin}`
    })
    @UseGuards(AuthGuard, RoleGuard)
    @RolesGuard(Roles.superadmin)
    @Post()
    createCenter(@Body() payload: CreateCreatorDto) {
        return this.creatorService.createCreator(payload)
    }

       @ApiOperation({ summary: `${Roles.superadmin}` })
    @UseGuards(AuthGuard, RoleGuard)
    @RolesGuard(Roles.superadmin)
    @Get(':id')
    getOne(@Param('id', ParseIntPipe) id: number) {
        return this.creatorService.getOne(id)
    }

    @ApiOperation({ summary: `${Roles.superadmin}` })
    @UseGuards(AuthGuard, RoleGuard)
    @RolesGuard(Roles.superadmin)
    @Put(':id')
    update(@Param('id', ParseIntPipe) id: number, @Body() payload: UpdateCreatorDto) {
        return this.creatorService.update(id, payload)
    }

    @ApiOperation({ summary: `${Roles.superadmin}` })
    @UseGuards(AuthGuard, RoleGuard)
    @RolesGuard(Roles.superadmin)
    @Delete(':id')
    remove(@Param('id', ParseIntPipe) id: number) {
        return this.creatorService.remove(id)
    }

}
