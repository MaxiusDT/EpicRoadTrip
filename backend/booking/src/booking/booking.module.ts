import { Module, forwardRef } from '@nestjs/common';
import { BookingService } from './booking.service';
import { BookingController } from './booking.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Booking } from './entities/booking.entity';
import { TripModule } from '../trip/trip.module';

@Module({
  imports: [
    forwardRef(() => TripModule),
    TypeOrmModule.forFeature([Booking])
  ],
  controllers: [BookingController],
  providers: [BookingService],
})
export class BookingModule { }
