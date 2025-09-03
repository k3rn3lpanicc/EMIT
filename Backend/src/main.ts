import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
// import * as crypto from 'crypto';
// (global as any).crypto = crypto;
import {
  DocumentBuilder,
  SwaggerDocumentOptions,
  SwaggerModule,
} from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Swagger configuration
  const options: SwaggerDocumentOptions = {
    deepScanRoutes: true,
  };

  const config = new DocumentBuilder()
    .setTitle('EMIT APIs')
    .setDescription('EMIT monitoring APIs & services')
    .setVersion('1.0')
    .addTag('Emit')
    .addBearerAuth()
    .build();
  const document = SwaggerModule.createDocument(app, config, options);
  SwaggerModule.setup('api', app, document);

  app.enableCors();

  await app.listen(3000);
}
bootstrap();
