import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Delete,
  Patch,
} from '@nestjs/common';
import { TravelTypeService } from './travel-type.service';
import { CreateTravelTypeDto } from './dto/create-travel-type.dto';
import { ApiBody, ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { UpdateTravelTypeDto } from './dto/update-travel-type.dto';
import { CreateUserDto } from '../users/dtos/create-user.dto';

/**
 * The controller for the travel types.
 * @class TravelTypeController
 * @constructor
 * @param travelTypeService - The service for the travel types.
 * @method create - Create a travel type
 * @method update - Update a travel type
 * @method findOne - Find a travel type
 * @method findAll - Find all travel types
 * @method remove - Remove a travel type
 * @example new TravelTypeController(travelTypeService)
 */
@Controller('travel-type')
@ApiTags('Travel Type')
export class TravelTypeController {
  constructor(private readonly travelTypeService: TravelTypeService) {}

  /**
   * Create a travel type.
   * @param createTravelTypeDto The travel type details.
   * @returns A promise that resolves the result of the 'create' request.
   */
  @Post()
  @ApiOperation({ summary: 'Create a travel type', tags: ['Travel Type'] })
  @ApiBody({ type: CreateTravelTypeDto })
  @ApiResponse({
    status: 201,
    description: 'The user has been successfully created.',
    type: CreateTravelTypeDto,
  })
  @ApiResponse({
    status: 400,
    description: 'Bad request',
    type: CreateUserDto,
  })
  create(@Body() createTravelTypeDto: CreateTravelTypeDto) {
    return this.travelTypeService.create(createTravelTypeDto);
  }

  /**
   * Find all travel types.
   * @returns A promise that resolves the result of the 'findAll' request.
   */
  @Get()
  @ApiOperation({ summary: 'Retrieve all travel types', tags: ['Retrieval'] })
  @ApiResponse({
    status: 200,
    description: 'A list of travel types.',
    type: [CreateTravelTypeDto],
  })
  findAll() {
    return this.travelTypeService.findAll();
  }

  /**
   * Find a travel type.
   * @param id The id of the travel type to find.
   * @returns A promise that resolves the result of the 'findOne' request.
   */
  @Get(':id')
  @ApiOperation({
    summary: 'Retrieve a travel type by ID',
    tags: ['Retrieval'],
  })
  @ApiResponse({
    status: 200,
    description: 'The travel type details.',
    type: CreateTravelTypeDto,
  })
  @ApiResponse({ status: 404, description: 'Travel type not found.' })
  findOne(@Param('id') id: string) {
    try {
      return this.travelTypeService.findOne(Number(+id));
    } catch (err) {
      console.log('ERROR');
      throw err;
    }
  }

  /**
   * Update a travel type.
   * @param id The id of the travel type to udpate.
   * @param updateTravelTypeDto The new travel type details.
   * @returns A promise that resolves the result of the 'update' request.
   */
  @Patch(':id')
  @ApiOperation({ summary: 'Update a travel type by ID', tags: ['Update'] })
  @ApiBody({ type: UpdateTravelTypeDto })
  @ApiResponse({
    status: 200,
    description: 'The travel type has been successfully updated.',
    type: UpdateTravelTypeDto,
  })
  @ApiResponse({ status: 404, description: 'Travel type not found.' })
  update(
    @Param('id') id: string,
    @Body() updateTravelTypeDto: UpdateTravelTypeDto,
  ) {
    return this.travelTypeService.update(Number(+id), updateTravelTypeDto);
  }

  /**
   * Remove a travel type.
   * @param id The id of the travel type to remove.
   * @returns A promise that resolves the result of the 'remove' request.
   */
  @Delete(':id')
  @ApiOperation({ summary: 'Delete a travel type by ID', tags: ['Deletion'] })
  @ApiResponse({
    status: 200,
    description: 'The travel type has been successfully deleted.',
  })
  @ApiResponse({ status: 404, description: 'Travel type not found.' })
  remove(@Param('id') id: string) {
    return this.travelTypeService.remove(Number(+id));
  }
}
