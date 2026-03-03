import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  Patch,
  Post,
  UsePipes,
  ValidationPipe,
} from '@nestjs/common';
import { Auth } from 'src/auth/decorators/auth.decorator';
import { CreateMasterDto } from './dto/create-master.dto';
import { UpdateMasterDto } from './dto/update-master.dto';
import { MasterService } from './master.service';

@Controller('masters')
export class MasterController {
  constructor(private readonly masterService: MasterService) {}

  @UsePipes(new ValidationPipe())
  @HttpCode(200)
  @Auth()
  @Post()
  create(@Body() dto: CreateMasterDto) {
    return this.masterService.create(dto);
  }

  @Get()
  findAll() {
    return this.masterService.findAll();
  }

  @Get('byLocation/:id')
  byLocationId(@Param('id') id: string) {
    console.log('locationId', id);

    return this.masterService.byLocationId(id);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.masterService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateMasterDto: UpdateMasterDto) {
    return this.masterService.update(+id, updateMasterDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.masterService.remove(+id);
  }
}
