import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { SearchService } from './search.service';
import { CreateSearchDto } from './dto/create-search.dto';

/**
 * Controller for Search
 * @class SearchController
 * @constructor SearchController constructor
 * @param {SearchService} searchService SearchService instance
 * @method create Create a search
 * @method findAll Find all searches
 * @method findOne Find one search
 * @method update Update a search
 * @method remove Remove search
 * @method findAllByUserId Find all searchs for a user
 */
@Controller()
export class SearchController {
  constructor(private readonly searchService: SearchService) {}

  /**
   * Create a search.
   * @param createSearchDto
   * @returns Promise of a created search
   */
  @MessagePattern('createSearch')
  create(@Payload() createSearchDto: CreateSearchDto) {
    return this.searchService.create(createSearchDto);
  }

  /**
   * Find all searchs.
   * @param createSearchDto
   * @returns Promise of all searches.
   */
  @MessagePattern('findAllSearch')
  findAll() {
    return this.searchService.findAll();
  }

  /**
   * Remove a search.
   * @param id
   * @returns Nothing or a 404 error search not found exception.
   */
  @MessagePattern('removeSearch')
  remove(@Payload() id: number) {
    return this.searchService.remove(id);
  }

  /**
   * Find all searches for a user.
   * @param idUser
   * @returns All searches for a user.
   */
  @MessagePattern('findAllByUserId')
  findAllByUserId(@Payload() idUser: number) {
    return this.searchService.findAllByUserId(idUser);
  }
}
