import { Module } from '@nestjs/common';
import { ApiCedulaService } from './api-cedula.service';
import { ApiCedulaController } from './api-cedula.controller';

@Module({
  controllers: [ApiCedulaController],
  providers: [ApiCedulaService],
})
export class ApiCedulaModule {}
