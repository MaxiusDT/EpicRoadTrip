import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Transport } from '@nestjs/microservices';
//import { ConfigService } from '@nestjs/config';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  //const configService = app.get(ConfigService);
  //console.log(configService.get<string>('POSTGRES_USER'));
  app.connectMicroservice({
    transport: Transport.TCP,
    options: {
      port: 3001,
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
