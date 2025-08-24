import { Injectable } from '@nestjs/common';
import { CreateApiCedulaDto } from './dto/create-api-cedula.dto';
import { UpdateApiCedulaDto } from './dto/update-api-cedula.dto';

@Injectable()
export class ApiCedulaService {
  create(createApiCedulaDto: CreateApiCedulaDto) {
    return 'This action adds a new apiCedula';
  }

  findAll() {
    return `This action returns all apiCedula`;
  }

  findOne(id: number) {
    return `This action returns a #${id} apiCedula`;
  }

  update(id: number, updateApiCedulaDto: UpdateApiCedulaDto) {
    return `This action updates a #${id} apiCedula`;
  }

  remove(id: number) {
    return `This action removes a #${id} apiCedula`;
  }
}
