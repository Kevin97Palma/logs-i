import { Test, TestingModule } from '@nestjs/testing';
import { ApiCedulaController } from './api-cedula.controller';
import { ApiCedulaService } from './api-cedula.service';

describe('ApiCedulaController', () => {
  let controller: ApiCedulaController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ApiCedulaController],
      providers: [ApiCedulaService],
    }).compile();

    controller = module.get<ApiCedulaController>(ApiCedulaController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
