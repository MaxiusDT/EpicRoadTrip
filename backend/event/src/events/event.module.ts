import { Module } from '@nestjs/common';
import { EventController } from './event.controller';
import { EventService } from './event.service';
import { HttpModule } from '@nestjs/axios';
import { FestivalService } from '../festivals/festivals.service';
import { MuseumService } from 'src/museums/museums.service';
import { CacheModule } from '@nestjs/cache-manager';

@Module({
  imports: [
    HttpModule,
    CacheModule.register({
      store: 'ioredis',
      host: 'localhost',
      port: 6379,
      tl: 86400,
    }),
  ],
  controllers: [EventController],
  providers: [EventService, FestivalService, MuseumService],
})
export class EventModule {}
