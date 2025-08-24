import { PartialType } from '@nestjs/mapped-types';
import { CreateApiCedulaDto } from './create-api-cedula.dto';

export class UpdateApiCedulaDto extends PartialType(CreateApiCedulaDto) {}
