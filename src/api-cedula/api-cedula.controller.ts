import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ApiCedulaService } from './api-cedula.service';
import { CreateApiCedulaDto } from './dto/create-api-cedula.dto';
import { UpdateApiCedulaDto } from './dto/update-api-cedula.dto';

@Controller('api-cedula')
export class ApiCedulaController {
  constructor(private readonly apiCedulaService: ApiCedulaService) {}

  @Post()
  create(@Body() createApiCedulaDto: CreateApiCedulaDto) {
    return this.apiCedulaService.create(createApiCedulaDto);
  }

  @Get()
  findAll() {
    return this.apiCedulaService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.apiCedulaService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateApiCedulaDto: UpdateApiCedulaDto) {
    return this.apiCedulaService.update(+id, updateApiCedulaDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.apiCedulaService.remove(+id);
  }
}
