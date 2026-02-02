import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { DataSource } from 'typeorm';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TypeOrmConfigService } from './database.config';
import { BookingModule } from './booking/booking.module';
import { TripModule } from './trip/trip.module';
import { TravelTypeModule } from './travel-type/travel-type.module';
import { SearchModule } from './search/search.module';

@Module({
  imports: [
    ConfigModule.forRoot(),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useClass: TypeOrmConfigService,
    }),
    BookingModule,
    TripModule,
    TravelTypeModule,
    SearchModule,
  ],
})
export class AppModule {
  constructor(private dataSource: DataSource) {}
}
