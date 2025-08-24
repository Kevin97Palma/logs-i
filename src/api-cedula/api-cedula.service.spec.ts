import { Test, TestingModule } from '@nestjs/testing';
import { ApiCedulaService } from './api-cedula.service';

describe('ApiCedulaService', () => {
  let service: ApiCedulaService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ApiCedulaService],
    }).compile();

    service = module.get<ApiCedulaService>(ApiCedulaService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
