import './instrument';

import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import * as compression from 'compression';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  // 우리의 프론트엔드 endpoint에만 열어주는 것이 바람직
  app.enableCors();
  // traffic이 많아지면 compression을 따로 하는 중간서버를 따로 운용하는 것이 바람직
  app.use(compression());
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));

  //Swagger 설정
  const config = new DocumentBuilder()
    .setTitle('Job Moa API')
    .setDescription('The Job Moa API description')
    .setVersion('1.0')
    .addBearerAuth()
    .build();
  const documentFactory = () => SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('swagger', app, documentFactory, {
    jsonDocumentUrl: '/swagger/json',
  });
  await app.listen(process.env.PORT ?? 3000);
}

void bootstrap();
