import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Res,
  HttpStatus,
} from '@nestjs/common';
import { SearchService } from './search.service';
import { CreateSearchDto } from './dto/create-search.dto';
import { UpdateSearchDto } from './dto/update-search.dto';
import {
  ApiBearerAuth,
  ApiBody,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { CreateUserDto } from '../users/dtos/create-user.dto';
import { UsersService } from '../users/users.service';
import { ShareDto } from './dto/share.dto';
import { lastValueFrom } from 'rxjs';
import { Response } from 'express';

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
@Controller('search')
@ApiTags('Search Controller')
@ApiBearerAuth('JWT-auth')
export class SearchController {
  constructor(
    private readonly searchService: SearchService,
    private readonly userService: UsersService,
  ) {}

  @Post('/share')
  @ApiOperation({ summary: 'Share Search', tags: ['Creation'] })
  @ApiBody({ type: ShareDto })
  async share(@Body() data: ShareDto, @Res() res: Response) {
    const obs = this.userService.findUserByEmail(data.mail);
    const user = await lastValueFrom(obs);

    if (user === null) {
      return res.status(HttpStatus.NOT_FOUND).send({
        status: 404,
        message: `User ${data.mail} Not Found`,
      });
    }

    data.search.userId = user.idUser;

    const tmp = this.searchService.create(data.search);

    const a = await lastValueFrom(tmp);

    if (a)
      return res
        .status(HttpStatus.CREATED)
        .send({ status: HttpStatus.CREATED });
    else return res.status(500).send({ status: 500 });
  }

  /**
   * Create a search.
   * @param createSearchDto
   * @returns Promise of a created search
   */
  @Post()
  @ApiOperation({ summary: 'Create a Search', tags: ['Creation'] })
  @ApiBody({ type: CreateSearchDto })
  @ApiResponse({
    status: 201,
    description: 'The search has been successfully created.',
  })
  @ApiResponse({
    status: 201,
    description: 'The search has been successfully created.',
  })
  @ApiResponse({ status: 400, description: 'Bad Request.' })
  create(@Body() createSearchDto: CreateSearchDto) {
    return this.searchService.create(createSearchDto);
  }

  /**
   * Find all searchs.
   * @param createSearchDto
   * @returns Promise of all searches.
   */
  @Get()
  @ApiOperation({ summary: 'Retrieve all search', tags: ['Retrieval'] })
  @ApiResponse({
    status: 200,
    description: 'A list of search.',
    type: [CreateSearchDto],
  })
  findAll() {
    return this.searchService.findAll();
  }

  /**
   * Find one search.
   * @param createSearchDto
   * @returns Promise of a search.
   */
  @Get(':id')
  @ApiOperation({ summary: 'Retrieve a search by ID', tags: ['Retrieval'] })
  @ApiResponse({
    status: 200,
    description: 'The search details.',
    type: CreateSearchDto,
  })
  @ApiResponse({ status: 404, description: 'User not found.' })
  findOne(@Param('id') id: string) {
    return this.searchService.findOne(+id);
  }

  /**
   * Update a search.
   * @param updateSearchDto
   * @method Promise of an updated search.
   */
  @Patch(':id')
  @ApiOperation({ summary: 'Update a search by ID', tags: ['Update'] })
  @ApiBody({ type: UpdateSearchDto })
  @ApiResponse({
    status: 200,
    description: 'The search has been successfully updated.',
    type: CreateSearchDto,
  })
  @ApiResponse({ status: 404, description: 'Search not found.' })
  update(@Param('id') id: string, @Body() updateSearchDto: UpdateSearchDto) {
    return this.searchService.update(+id, updateSearchDto);
  }

  /**
   * Remove a search.
   * @param id
   * @returns Nothing or a 404 error search not found exception.
   */
  @Delete(':id')
  @ApiOperation({ summary: 'Delete a search by ID', tags: ['Deletion'] })
  @ApiResponse({
    status: 200,
    description: 'The search has been successfully deleted.',
  })
  @ApiResponse({ status: 404, description: 'Search not found.' })
  remove(@Param('id') id: string) {
    return this.searchService.remove(+id);
  }

  /**
   * Find all searches for a user.
   * @param idUser
   * @returns All searches for a user.
   */
  @Get('/findAllByUserId/:id')
  @ApiOperation({ summary: 'Get all search by user ID', tags: ['Retrieval'] })
  @ApiResponse({
    status: 200,
    description: 'A list of search.',
  })
  findAllByUserId(@Param('id') id: string) {
    return this.searchService.findAllByUserId(+id);
  }
}
