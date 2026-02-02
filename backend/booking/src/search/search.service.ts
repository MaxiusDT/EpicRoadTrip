import { Injectable } from '@nestjs/common';
import { CreateSearchDto } from './dto/create-search.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Search } from './entities/search.entity';

/**
 * Service for handling searches.
 * @class SearchService
 * @constructor SearchService constructor
 * @param {SearchService} searchService SearchService instance
 * @method create Create a search
 * @method findAll Find all searches
 * @method findOne Find one search
 * @method update Update a search
 * @method remove Remove search
 * @method findAllByUserId Find all searchs for a user
 */
@Injectable()
export class SearchService {
  constructor(
    @InjectRepository(Search) private readonly searchRepo: Repository<Search>,
  ) {}

  /**
   * Create a search.
   * @param createSearchDto
   * @returns Promise of a created search
   */
  create(createSearchDto: CreateSearchDto) {
    const { trip, userId, depart, arrive, dateDebut, arriveCode, y, x } =
      createSearchDto;

    const a = this.searchRepo.create({
      userId,
      dateDebut,
      arrive,
      depart,
      arriveCode,
      x,
      y,
      trip: {
        idTrip: trip,
      },
    });
    return this.searchRepo.save(a);
  }

  /**
   * Find all searchs.
   * @param createSearchDto
   * @returns Promise of all searches.
   */
  findAll() {
    return this.searchRepo.find();
  }

  /**
   * Remove a search.
   * @param id
   * @returns Nothing or a 404 error search not found exception.
   */
  remove(id: number) {
    return this.searchRepo.delete(id);
  }

  /**
   * Find all searches for a user.
   * @param idUser
   * @returns All searches for a user.
   */
  findAllByUserId(userId: number) {
    return this.searchRepo.find({
      where: {
        userId: userId,
      },
      relations: ['trip', 'trip.travelType'],
      select: {
        trip: {
          idTrip: true,
          arrival: true,
          departure: true,
          startDate: true,
          endDate: true,
          price: true,
          travelType: {
            idTravelType: true,
            travelType: true,
          },
        },
      },
    });
  }
}
