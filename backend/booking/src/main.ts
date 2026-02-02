/* eslint-disable prettier/prettier */
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Transport } from '@nestjs/microservices';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.connectMicroservice({
    transport: Transport.TCP,
    options: {
      port: 3002,
    },
  });
  app.enableCors();
  await app.startAllMicroservices();
  process.on('SIGINT', () => {
    app.close();
    process.exit(0);
  });
  process.on('exit', () => {
    app.close();
    process.exit(0);
  });
}
bootstrap();