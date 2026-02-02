// gateway/test/events.e2e-spec.ts
import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import * as request from 'supertest';
import { AppModule } from '../src/app.module';

describe('Events (e2e)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('should return events data via gateway', async () => {
    // Simulez la requête depuis la gateway
    const response = await request(app.getHttpServer())
      .get('/events')
      .query({ city: '93000', keyword: 'art' })
      .expect(200);

    expect(response.body).toMatchObject({
      festivals: {
        results: expect.any(Array),
        total_count: expect.any(Number),
      },
      museums: {
        results: expect.any(Array),
        total_count: expect.any(Number),
      },
    });
  });

  it('should return specific festival data via gateway', async () => {
    const response = await request(app.getHttpServer())
      .get('/events/festivals')
      .query({ city: '93000' })
      .expect(200);

    expect(response.body).toMatchObject({
      total_count: expect.any(Number),
      results: expect.any(Array),
    });
  });

  it('should return specific museum data via gateway', async () => {
    const response = await request(app.getHttpServer())
      .get('/events/museums')
      .query({ city: '93000' })
      .expect(200);

    expect(response.body).toMatchObject({
      total_count: expect.any(Number),
      results: expect.any(Array),
    });
  });
});
