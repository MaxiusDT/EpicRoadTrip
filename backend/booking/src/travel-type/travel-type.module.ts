import { Module } from '@nestjs/common';
import { TravelTypeService } from './travel-type.service';
import { TravelTypeController } from './travel-type.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TravelType } from './entities/travel-type.entity';

@Module({
  imports: [TypeOrmModule.forFeature([TravelType])],
  controllers: [TravelTypeController],
  providers: [TravelTypeService],
  exports: [TravelTypeService]
})
export class TravelTypeModule { }
