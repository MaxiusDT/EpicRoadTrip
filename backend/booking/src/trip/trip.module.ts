import { Module, forwardRef } from '@nestjs/common';
import { TripService } from './trip.service';
import { TripController } from './trip.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Trip } from './entities/trip.entity';
import { TravelTypeModule } from '../travel-type/travel-type.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([Trip]),
    forwardRef(() => TravelTypeModule)
  ],
  controllers: [TripController],
  providers: [TripService],
  exports: [TripService]
})
export class TripModule { }