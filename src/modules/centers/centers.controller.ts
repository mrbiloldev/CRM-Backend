import { Body, Controller, Get, Post } from '@nestjs/common';
import { CentersService } from './centers.service';
import { CreateCenterDto } from './dto/create-center.dto';

@Controller('centers')
export class CentersController {
    constructor(private readonly centerService: CentersService){}

    @Get()
    getAllCenters(){
        return this.centerService.getAllCenters()
    }

    @Post()
    createCenter(@Body() payload:CreateCenterDto){
        this.centerService.createCenter(payload)
        return {
            succes: true,
            message: "Center created"
        }
    }
}
