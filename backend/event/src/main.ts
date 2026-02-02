import { NestFactory } from '@nestjs/core';
import { Transport } from '@nestjs/microservices';
import { EventModule } from './events/event.module';

async function bootstrap() {
  const app = await NestFactory.create(EventModule);
  app.connectMicroservice({
    transport: Transport.TCP,
    options: {
      port: 3003,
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
