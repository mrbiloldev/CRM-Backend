import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, Put, Req, UploadedFile, UseGuards, UseInterceptors } from '@nestjs/common';
import { AdminsService } from './admins.service';
import { ApiBearerAuth, ApiBody, ApiConsumes, ApiOperation } from '@nestjs/swagger';
import { Gender, Roles } from '../../generated/prisma/enums';
import { AuthGuard } from '../../common/guards/auth-guard';
import { RoleGuard } from '../../common/guards/role-guard';
import { RolesGuard } from '../../common/decorators/roles';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname, join } from 'path';
import { CreateAdminDto } from './dto/create.admin.dto';
import { UpdateAdminDto } from './dto/update.admin.dto';


@ApiBearerAuth()
@Controller('admins')
export class AdminsController {
    constructor(private readonly adminService: AdminsService) { }

    @ApiOperation({
        summary: `${Roles.admin} ${Roles.creator}`
    })
    @UseGuards(AuthGuard, RoleGuard)
    @RolesGuard(Roles.admin, Roles.creator)
    @Get()
    getAllAdmins(@Req() req: Request & { user: any }) {
        return this.adminService.getAllAdmins(req["user"])
    }


    @ApiOperation({
        summary: `${Roles.creator}`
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
                gender: { type: "string", enum: Object.values(Gender) },
                photo: { type: "string", format: "binary" },
                branch_id: { type: "number", example: 1 }
            }
        }
    })
    @UseGuards(AuthGuard, RoleGuard)
    @RolesGuard(Roles.creator)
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
        @Body() payload: CreateAdminDto,
        @Req() req: Request & { user: any },
        @UploadedFile() file: Express.Multer.File
    ) {
        return this.adminService.createAdmin(payload, req["user"], file.filename)
    }
    @ApiOperation({ summary: `${Roles.creator}` })
    @UseGuards(AuthGuard, RoleGuard)
    @RolesGuard(Roles.creator)
    @Get(':id')
    getOne(@Param('id', ParseIntPipe) id: number, @Req() req: Request & { user: any }) {
        return this.adminService.getOne(id, req['user'])
    }

    @ApiOperation({ summary: `${Roles.creator}` })
    @UseGuards(AuthGuard, RoleGuard)
    @RolesGuard(Roles.creator)
    @Put(':id')
    update(@Param('id', ParseIntPipe) id: number, @Body() payload: UpdateAdminDto, @Req() req: Request & { user: any }) {
        return this.adminService.update(id, payload, req['user'])
    }

    @ApiOperation({ summary: `${Roles.creator}` })
    @UseGuards(AuthGuard, RoleGuard)
    @RolesGuard(Roles.creator)
    @Delete(':id')
    remove(@Param('id', ParseIntPipe) id: number, @Req() req: Request & { user: any }) {
        return this.adminService.remove(id, req['user'])
    }
}
