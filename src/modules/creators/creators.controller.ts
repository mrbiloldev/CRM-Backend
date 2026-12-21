import { Body, Controller, Get, Post } from '@nestjs/common';
import { CreateCreatorDto } from './dto/create.creator.dto';
import { CreatorsService } from './creators.service';

@Controller('creators')
export class CreatorsController {
    constructor(private readonly creatorService: CreatorsService) { }

    @Get()
    getAllCreators(){
        return this.creatorService.getAllCreators()
    }

    @Post()
    createCenter(@Body() payload: CreateCreatorDto){
        return this.creatorService.createCreator(payload)
    }
}
