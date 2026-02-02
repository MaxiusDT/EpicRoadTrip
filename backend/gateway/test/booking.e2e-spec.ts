import { INestApplication } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { AppModule } from '../src/app.module';
import * as request from 'supertest';
import { TravelType } from '../../booking/src/travel-type/entities/travel-type.entity';

describe('Travel-Type and Trip (e2e)', () => {
  let app: INestApplication;
  let tripId: number;
  let getTripOneId: number;
  let getOneTravelType: number;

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

  it('/travel-type (POST)', async () => {
    const response = await request(app.getHttpServer())
      .post('/travel-type')
      .send({ travelType: 'Business' })
      .expect(201);
    expect(response.body).toEqual({
      travelType: 'Business',
      idTravelType: expect.any(Number),
    });
  });

  it('/travel-type (GET)', async () => {
    const response = await request(app.getHttpServer())
      .get('/travel-type')
      .expect(200);
    getOneTravelType = response.body[0].idTravelType;

    expect(response.body).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          idTravelType: expect.any(Number),
          travelType: expect.any(String),
        }),
      ]),
    );
  });

  it('/travel-type/:id (GET)', async () => {
    const getType = await request(app.getHttpServer())
      .get(`/travel-type/${getOneTravelType}`)
      .expect(200);
    expect(getType.body).toEqual({
      idTravelType: getOneTravelType,
      travelType: expect.any(String),
    });
  });

  it('/trip (POST)', async () => {
    const randomCode = `75 ${Math.floor(Math.random() * 1000)
      .toString()
      .padStart(3, '0')}`;
    const createTripDto = {
      startDate: '2024-04-23',
      endDate: '2024-04-27',
      departure: 'Toulouse',
      arrival: 'Paris',
      arrivalCode: randomCode,
      price: 100,
    };

    const response = await request(app.getHttpServer())
      .post('/trip')
      .send(createTripDto)
      .expect(201);
    tripId = response.body.idTrip;
  });

  it('/trip (GET)', async () => {
    const getTripAllBody = await request(app.getHttpServer())
      .get('/trip')
      .expect(200);
    getTripOneId = getTripAllBody.body[0].idTrip;

    expect(getTripAllBody.body).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          idTrip: expect.any(Number),
          startDate: expect.any(String),
          endDate: expect.any(String),
          departure: expect.any(String),
          arrival: expect.any(String),
          arrivalCode: expect.any(String),
          price: expect.any(Number),
        }),
      ]),
    );
  });

  it('/trip/:id (GET)', async () => {
    const getTrip = await request(app.getHttpServer())
      .get(`/trip/${getTripOneId}`)
      .expect(200);
    expect(getTrip.body).toEqual({
      idTrip: getTripOneId,
      startDate: expect.any(String),
      endDate: expect.any(String),
      departure: expect.any(String),
      arrival: expect.any(String),
      arrivalCode: expect.any(String),
      price: expect.any(Number),
    });
  });

  it('/trip/:id (PATCH)', async () => {
    const tripFind = await request(app.getHttpServer())
      .get(`/trip/${tripId}`)
      .expect(200);
    const updateTripDto = {
      ...tripFind.body,
      startDate: '2024-04-25',
      endDate: '2024-04-28',
    };

    const response = await request(app.getHttpServer())
      .patch(`/trip/${tripFind.body.idTrip}`)
      .send(updateTripDto)
      .expect(200);

    expect(response.body.idTrip).toEqual(tripId);
  });

  it('/trip/:id (DELETE)', async () => {
    await request(app.getHttpServer()).delete(`/trip/${tripId}`).expect(200);
  });

  it('/trip/:id (GET)', async () => {
    await request(app.getHttpServer()).get(`/trip/${tripId}`).expect(500);
  });

  it('/travel-type/:id (DELETE)', async () => {
    const travelTypetoDelete = await request(app.getHttpServer())
      .get('/travel-type')
      .expect(200);

    const travelTypeId = travelTypetoDelete.body.find(
      (type: TravelType) => type.travelType === 'Business',
    );

    await request(app.getHttpServer())
      .delete(`/travel-type/${travelTypeId}`)
      .expect(200);
  });
});
