import { Body, Controller, Get, Post, Req, UploadedFile, UseGuards, UseInterceptors } from '@nestjs/common';
import { TeachersService } from './teachers.service';
import { CreateTecaherDto } from './dto/create.teacher.dto';
import { ApiBearerAuth, ApiBody, ApiConsumes, ApiOperation } from '@nestjs/swagger';
import { Gender, Roles } from '../../generated/prisma/enums';
import { AuthGuard } from '../../common/guards/auth-guard';
import { RoleGuard } from '../../common/guards/role-guard';
import { RolesGuard } from '../../common/decorators/roles';
import { FileInterceptor } from "@nestjs/platform-express"
import { diskStorage } from "multer"
import { extname, join } from 'path';

@ApiBearerAuth()
@Controller('teachers')
export class TeachersController {
    constructor(private readonly teacherService: TeachersService) { }

    @ApiOperation({
        summary: `${Roles.admin} ${Roles.creator}`
    })
    @UseGuards(AuthGuard, RoleGuard)
    @RolesGuard(Roles.admin, Roles.creator)
    @Get()
    getAllTeacher() {
        return this.teacherService.getAllTeachers()
    }

    @ApiOperation({
        summary: `${Roles.admin}`
    })
    @ApiConsumes("multipart/form-data")
    @ApiBody({
        schema: {
            type: "object",
            properties: {
                fullname: { type: "string", example: "Ali" },
                phone: { type: "string", example: "+998901234567" },
                email: { type: "string", example: "ali@gmail.com" },
                password: { type: "string", example: "1234567" },
                birth_date: { type: "string", example: "2000-10-10" },
                role: { type: "string", enum: Object.values(Roles) },
                gender: { type: "string", enum: Object.values(Gender) },
                photo: { type: "string", format: "binary" }
            }
        }
    })
    @UseGuards(AuthGuard, RoleGuard)
    @RolesGuard(Roles.admin)
    @Post()
    @UseInterceptors(FileInterceptor("photo", {
        storage: diskStorage({
            destination: join(process.cwd(), "src", "uploads"),
            filename: (req, file, cb) => {
                const fileName = Date.now() + extname(file.originalname)
                cb(null, fileName)
            }
        })
    }))
    createTeacher(
        @Body() payload: CreateTecaherDto,
        @Req() req: Request & { user: any },
        @UploadedFile() file?: Express.Multer.File
    ) {
        return this.teacherService.createTeacher(payload, req["user"], file?.filename)
    }
}
