import { NestFactory } from '@nestjs/core';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import * as bodyParser from 'body-parser';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.enableCors();

  app.use(bodyParser.json({ verify: (req, res, buf) => {
    (req as any).rawBody = buf.toString();
  }}));

  const config = new DocumentBuilder()
    .setTitle('AdotaPet Docs')
    .setDescription('API para o projeto de Extensão AdotaPet')
    .setVersion('1.0')
    .addBearerAuth(
      {
        // I was also testing it without prefix 'Bearer ' before the JWT
        description: 'Token JWT',
        bearerFormat: 'JWT', // I`ve tested not to use this field, but the result was the same
        scheme: 'bearer',
        type: 'http',
      },
    )
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);

  app.useGlobalPipes(new ValidationPipe());

  const port = process.env.PORT || 3000; // Porta padrão é 3000
  await app.listen(port);
  console.log(`Application is running on: http://localhost:${port}`);
}
bootstrap();