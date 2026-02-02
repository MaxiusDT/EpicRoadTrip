import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import * as client from 'prom-client';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors();
  app.useGlobalPipes(new ValidationPipe());
  // Créer un collecteur de métriques de base
  const collectDefaultMetrics = client.collectDefaultMetrics;
  // Métriques collectées toutes les 5000 millisecondes
  collectDefaultMetrics({ prefix: 'nestjs_' });

  // Endpoint pour exposer les métriques Prometheus
  app.getHttpAdapter().get('/metrics', async (req, res) => {
    res.set('Content-Type', client.register.contentType);
    res.send(await client.register.metrics());
  });
  const config = new DocumentBuilder()
    .setTitle('Gateway API')
    .setVersion('1.0')
    .addBearerAuth(
      {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        name: 'JWT',
        description: 'Enter JWT token',
        in: 'header',
      },
      'JWT-auth',
    )
    .addTag('gateway')
    .build();

  const document = SwaggerModule.createDocument(app, config);

  SwaggerModule.setup('api', app, document);

  await app.listen(3000);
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
