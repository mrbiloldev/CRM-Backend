import { Body, Controller, Get, Param, ParseIntPipe, Post, Req, UseGuards } from '@nestjs/common';
import { CourseService } from './course.service';
import { CreateCourseDto } from './dto/create.dto';
import { ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { RolesGuard } from '../../common/decorators/roles';
import { AuthGuard } from '../../common/guards/auth-guard';
import { Roles } from '../../generated/prisma/enums';
import { RoleGuard } from '../../common/guards/role-guard';


@ApiBearerAuth()
@Controller('course')
export class CourseController {
    constructor(private readonly courseSevice: CourseService){}

     @ApiOperation({
        summary: `${Roles.creator}, ${Roles.admin}`
    })      
    @UseGuards(AuthGuard, RoleGuard)
    @RolesGuard(Roles.admin, Roles.creator)
    @Get(":branchId")
    getCourses(
        @Param("branchId", ParseIntPipe) id: number,
        @Req() req: Request & { user: Parameters<CourseService["getCourses"]>[1] }
    ){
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
    ){
        return this.courseSevice.create(payload, req["user"])
    }
}
