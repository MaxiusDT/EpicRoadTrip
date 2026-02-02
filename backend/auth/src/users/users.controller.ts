import { Controller } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dtos/create-user.dto';
import { UpdateUserDto } from './dtos/update-user.dto';
import { MessagePattern } from '@nestjs/microservices';

/**
 * Controller for Users entity.
 * @class UsersController
 * @constructor UsersController constructor
 * @param {UsersService} usersService instance
 * @method create - Create a user
 * @method getAllUsers - Find all users
 * @method getUserById - Find a user by his id
 * @method updateUserById - Update a user found by his id
 * @method removeById - Remove the user found by his id
 */
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  /**
   * Create a user.
   * @param createUserDto - The user's informations. 
   * @returns The created user (Promise).
   */
  @MessagePattern('create_user')
  create(createUserDto: CreateUserDto) {
    return this.usersService.create(createUserDto);
  }

  /**
   * Find all users.
   * @returns All the users (Promise).
   */
  @MessagePattern('get_all_users')
  getAllUsers() {
    return this.usersService.getAllUsers();
  }

  /**
   * Find a user by his id.
   * @param idUser - The id of the user to find.
   * @returns The user found by his id (Promise).
   */
  @MessagePattern('get_user_by_id')
  getUserById(idUser: number) {
    return this.usersService.getUserById(idUser);
  }

  /**
   * Update a user found by his id.
   * @param data: { idUser: number; updateUserDto: UpdateUserDto}
   * @returns The user with 'idUser' updated with Dto values (Promise).
   */
  @MessagePattern('update_user_by_id')
  updateUserById(data: { idUser: number; updateUserDto: UpdateUserDto }) {
    return this.usersService.updateUserById(data.idUser, data.updateUserDto);
  }

  /**
   * Delete a user found by hos id.
   * @param idUser - The id of the user to delete.
   * @returns Nothing if the user has been deleted or a 404 error if the user was not found.
   */
  @MessagePattern('delete_user_by_id')
  removeById(idUser: number) {
    return this.usersService.removeById(idUser);
  }

  @MessagePattern("findUserByEmail")
  findUserByMail(mail: string) {
    return this.usersService.findUserByMail(mail);
  }
  // @Delete(':id')

  // remove(@Param('id') id: string) {

  //   return this.usersService.remove(+id);

  // }
}
