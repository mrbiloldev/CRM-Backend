import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, Put, Req, UseGuards } from '@nestjs/common';
import { CourseService } from './course.service';
import { CreateCourseDto, UpdateCourseDto } from './dto/create.dto';
import { ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { RolesGuard } from '../../common/decorators/roles';
import { AuthGuard } from '../../common/guards/auth-guard';
import { Roles } from '../../generated/prisma/enums';
import { RoleGuard } from '../../common/guards/role-guard';


@ApiBearerAuth()
@Controller('course')
export class CourseController {
    constructor(private readonly courseSevice: CourseService) { }

    @ApiOperation({
        summary: `${Roles.creator}, ${Roles.admin}`
    })
    @UseGuards(AuthGuard, RoleGuard)
    @RolesGuard(Roles.admin, Roles.creator)
    @Get(":branchId")
    getCourses(
        @Param("branchId", ParseIntPipe) id: number,
        @Req() req: Request & { user: Parameters<CourseService["getCourses"]>[1] }
    ) {
        return this.courseSevice.getCourses(id, req["user"])
    }

    @ApiOperation({
        summary: `${Roles.creator}, ${Roles.admin}`
    })
    @UseGuards(AuthGuard, RoleGuard)
    @RolesGuard(Roles.admin, Roles.creator)
    @Post()
    createCourse(
        @Body() payload: CreateCourseDto,
        @Req() req: Request & { user: Parameters<CourseService["create"]>[1] }
    ) {
        return this.courseSevice.create(payload, req["user"])
    }

    @ApiOperation({ summary: `${Roles.creator}, ${Roles.admin}` })
    @UseGuards(AuthGuard, RoleGuard)
    @RolesGuard(Roles.creator, Roles.admin)
    @Get('one/:id')
    getOne(
        @Param('id', ParseIntPipe) id: number,
        @Req() req: Request & { user: any }
    ) {
        return this.courseSevice.getOne(id, req['user'])
    }

    @ApiOperation({ summary: `${Roles.creator}, ${Roles.admin}` })
    @UseGuards(AuthGuard, RoleGuard)
    @RolesGuard(Roles.creator, Roles.admin)
    @Put(':id')
    update(
        @Param('id', ParseIntPipe) id: number,
        @Body() payload: UpdateCourseDto,
        @Req() req: Request & { user: any }
    ) {
        return this.courseSevice.update(id, payload, req['user'])
    }

    @ApiOperation({ summary: `${Roles.creator}, ${Roles.admin}` })
    @UseGuards(AuthGuard, RoleGuard)
    @RolesGuard(Roles.creator, Roles.admin)
    @Delete(':id')
    remove(@Param('id', ParseIntPipe) id: number, @Req() req: Request & { user: any }) {
        return this.courseSevice.remove(id, req['user'])
    }

}
