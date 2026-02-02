import { forwardRef, Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { APP_INTERCEPTOR } from '@nestjs/core';
import { PrometheusModule } from '@willsoto/nestjs-prometheus';

import { UsersModule } from './users/users.module';
import { UsersController } from './users/users.controller';
import { UsersService } from './users/users.service';

import { AuthController } from './auth/auth.controller';
import { AuthModule } from './auth/auth.module';
import { AuthService } from './auth/auth.service';

import { EventModule } from './events/event.module';
import { EventController } from './events/event.controller';
import { EventService } from './events/event.service';

import { BookingModule } from './booking/booking.module';
import { BookingService } from './booking/booking.service';
import { BookingController } from './booking/booking.controller';

import { TripModule } from './trip/trip.module';
import { TripService } from './trip/trip.service';
import { TripController } from './trip/trip.controller';

import { TravelTypeModule } from './travel-type/travel-type.module';
import { TravelTypeController } from './travel-type/travel-type.controller';
import { TravelTypeService } from './travel-type/travel-type.service';

import { SearchModule } from './search/search.module';
import { SearchController } from './search/search.controller';
import { SearchService } from './search/search.service';
import { LoggingInterceptor } from './loggings.interceptors';

@Module({
  imports: [
    PrometheusModule.register({
      defaultMetrics: {
        enabled: true,
        config: {},
      },
    }),
    ConfigModule.forRoot(),
    JwtModule.registerAsync({
      imports: [ConfigModule],
      useFactory: async (configService: ConfigService) => ({
        secret: configService.get<string>('JWT_SECRET'),
        signOptions: { expiresIn: '1h' },
      }),
      inject: [ConfigService],
    }),
    ClientsModule.register([
      {
        name: 'AUTH',
        transport: Transport.TCP,
        options: {
          port: 3001,
        },
      },
      {
        name: 'BOOKING',
        transport: Transport.TCP,
        options: {
          port: 3002,
        },
      },
      {
        name: 'EVENT',
        transport: Transport.TCP,
        options: {
          port: 3003,
        },
      },
    ]),
    UsersModule,
    AuthModule,
    EventModule,
    SearchModule,
    BookingModule,
    TripModule,
    forwardRef(() => TravelTypeModule),
  ],
  controllers: [
    UsersController,
    AuthController,
    EventController,
    BookingController,
    SearchController,
    TripController,
    TravelTypeController,
  ],
  providers: [
    UsersService,
    SearchService,
    AuthService,
    EventService,
    BookingService,
    TripService,
    TravelTypeService,
    {
      provide: APP_INTERCEPTOR,
      useClass: LoggingInterceptor,
    },
  ],
})
export class AppModule {}
