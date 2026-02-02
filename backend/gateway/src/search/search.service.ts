import { Inject, Injectable } from '@nestjs/common';
import { CreateSearchDto } from './dto/create-search.dto';
import { UpdateSearchDto } from './dto/update-search.dto';
import { ClientProxy } from '@nestjs/microservices';

/**
 * Service for handling searches.
 * @class SearchService
 * @constructor SearchService constructor
 * @param {ClientProxy} bookingClient ClientProxy
 * @method create Create a search
 * @method findAll Find all searches
 * @method findOne Find one search
 * @method update Update a search
 * @method remove Remove search
 * @method findAllByUserId Find all searchs for a user
 */
@Injectable()
export class SearchService {
  constructor(@Inject('BOOKING') private readonly bookingClient: ClientProxy) {}

  /**
   * Create a search.
   * @param createSearchDto
   * @returns Promise of a created search
   */
  create(createSearchDto: CreateSearchDto) {
    return this.bookingClient.send('createSearch', createSearchDto);
  }

  /**
   * Find all searchs.
   * @param createSearchDto
   * @returns Promise of all searches.
   */
  findAll() {
    return this.bookingClient.send('findAllSearch', {});
  }

  /**
   * Find one search.
   * @param createSearchDto
   * @returns Promise of a search.
   */
  findOne(id: number) {
    return this.bookingClient.send('findOneSearch', id);
  }

  /**
   * Update a search.
   * @param updateSearchDto
   * @method Promise of an updated search.
   */
  update(id: number, updateSearchDto: UpdateSearchDto) {
    return this.bookingClient.send('updateSearch', { id, updateSearchDto });
  }

  /**
   * Remove a search.
   * @param id
   * @returns Nothing or a 404 error search not found exception.
   */
  remove(id: number) {
    return this.bookingClient.send('removeSearch', id);
  }

  /**
   * Find all searches for a user.
   * @param idUser
   * @returns All searches for a user.
   */
  findAllByUserId(userId: number) {
    return this.bookingClient.send('findAllByUserId', userId);
  }
}
