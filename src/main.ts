import { NestFactory } from '@nestjs/core';
import { NestExpressApplication } from '@nestjs/platform-express';
import * as cookieParser from 'cookie-parser';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);

  app.use(cookieParser());
  app.setGlobalPrefix('api');

  app.enableCors({
    origin: ['http://192.168.0.108:3000', 'http://localhost:3000'],
    credentials: true,
    exposedHeaders: ['set-cookie'],
  });

  await app.listen(process.env.PORT ?? 3001, 'localhost');
}
bootstrap();
