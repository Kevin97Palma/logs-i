import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ApiCedulaModule } from './api-cedula/api-cedula.module';

@Module({
  imports: [ApiCedulaModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
