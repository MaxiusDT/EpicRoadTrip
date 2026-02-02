import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  UseGuards,
} from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dtos/create-user.dto';
import { UpdateUserDto } from './dtos/update-user.dto';
import {
  ApiBearerAuth,
  ApiBody,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { AuthGuard } from '../auth/auth.guard';

/**
 * Controller for Users entity.
 * @class UsersController
 * @constructor UsersController constructor
 * @param {UsersService} usersService instance
 * @method getAllUsers - Find all users
 * @method getUserById - Find a user by his id
 * @method updateUserById - Update a user found by his id
 * @method removeById - Remove the user found by his id
 */
@Controller('users')
@UseGuards(AuthGuard)
@ApiTags('User')
@ApiBearerAuth('JWT-auth')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  /**
   * Find all users.
   * @returns All the users (Promise).
   */
  @Get()
  @ApiOperation({ summary: 'Retrieve all users', tags: ['Retrieval'] })
  @ApiResponse({
    status: 200,
    description: 'A list of users.',
    type: [CreateUserDto],
  })
  @ApiResponse({
    status: 200,
    description: 'A list of users.',
    type: [CreateUserDto],
  })
  getAllUsers() {
    return this.usersService.getAllUsers();
  }

  /**
   * Find a user by his id.
   * @param idUser - The id of the user to find.
   * @returns The user found by his id (Promise).
   */
  @Get(':idUser')
  @ApiOperation({ summary: 'Retrieve a user by ID', tags: ['Retrieval'] })
  @ApiResponse({
    status: 200,
    description: 'The user details.',
    type: CreateUserDto,
  })
  @ApiResponse({
    status: 200,
    description: 'The user details.',
    type: CreateUserDto,
  })
  @ApiResponse({ status: 404, description: 'User not found.' })
  getUserById(@Param() params: any) {
    return this.usersService.getUserById(+params.idUser);
  }

  /**
   * Update a user found by his id.
   * @param data: { idUser: number; updateUserDto: UpdateUserDto}
   * @returns The user with 'idUser' updated with Dto values (Promise).
   */
  @Patch(':idUser')
  @ApiOperation({ summary: 'Update a user by ID', tags: ['Update'] })
  @ApiBody({ type: UpdateUserDto }) // Describes the request body for an update
  @ApiResponse({
    status: 200,
    description: 'The user has been successfully updated.',
    type: CreateUserDto,
  })
  @ApiResponse({
    status: 200,
    description: 'The user has been successfully updated.',
    type: CreateUserDto,
  })
  @ApiResponse({ status: 404, description: 'User not found.' })
  updateUserById(@Param() params: any, @Body() updateUserDto: UpdateUserDto) {
    return this.usersService.updateUserById(+params.idUser, updateUserDto);
  }

  /**
   * Delete a user found by hos id.
   * @param idUser - The id of the user to delete.
   * @returns Nothing if the user has been deleted or a 404 error if the user was not found.
   */
  @Delete(':idUser')
  @ApiOperation({ summary: 'Delete a user by ID', tags: ['Deletion'] })
  @ApiResponse({
    status: 200,
    description: 'The user has been successfully deleted.',
  })
  @ApiResponse({
    status: 200,
    description: 'The user has been successfully deleted.',
  })
  @ApiResponse({ status: 404, description: 'User not found.' })
  removeById(@Param() params: any) {
    return this.usersService.removeById(+params.idUser);
  }
}
