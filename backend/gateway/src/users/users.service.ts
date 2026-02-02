import { Inject, Injectable } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { CreateUserDto } from './dtos/create-user.dto';
import { UpdateUserDto } from './dtos/update-user.dto';

/**
 * Service for handling users.
 * @class UsersService
 * @constructor UsersService constructor
 * @param {ClientProxy} authClient ClientProxy instance
 * @param {ClientProxy} bookingClient ClientProxy instance
 * @param {ClientProxy} eventClient ClientProxy instance
 * @method signIn - Sign in a user
 * @method createUser - Create a user
 * @method getAllUsers - Find all users
 * @method getUserById - Find a user by his id
 * @method getUserByEmail - Find a user by his email
 * @method updateUserById - Update a user found by his id
 * @method removeById - Remove the user found by his id
 * @method seed - Create a user at the database creation
 */
@Injectable()
export class UsersService {
  constructor(
    @Inject('AUTH') private readonly authClient: ClientProxy,
    @Inject('BOOKING') private readonly bookingClient: ClientProxy,
    @Inject('EVENT') private readonly eventClient: ClientProxy,
  ) {}

  /**
   * Sign in a user.
   * @param signInDto - The user credentials value.
   * @returns A new valid token (Promise) or an UnauthorizedException.
   */
  signIn(signInDto: any) {
    return this.authClient.send('sign_in', signInDto);
  }

  /**
   * Create a user.
   * @param createUserDto - The user's informations.
   * @returns The created user (Promise).
   */
  createUser(createUserDto: CreateUserDto) {
    return this.authClient.send('create_user', createUserDto);
  }

  /**
   * Find all users.
   * @returns All the users (Promise).
   */
  getAllUsers() {
    return this.authClient.send('get_all_users', {});
  }

  /**
   * Find a user by his id.
   * @param idUser - The id of the user to find.
   * @returns The user found by his id (Promise).
   */
  getUserById(idUser: number) {
    return this.authClient.send('get_user_by_id', idUser);
  }

  /**
   * Update a user found by his id.
   * @param data: { idUser: number; updateUserDto: UpdateUserDto}
   * @returns The user with 'idUser' updated with Dto values (Promise).
   */
  updateUserById(idUser: number, updateUserDto: UpdateUserDto) {
    return this.authClient.send('update_user_by_id', { idUser, updateUserDto });
  }

  /**
   * Delete a user found by hos id.
   * @param idUser - The id of the user to delete.
   * @returns Nothing if the user has been deleted or a 404 error if the user was not found.
   */
  removeById(idUser: number) {
    return this.authClient.send('delete_user_by_id', idUser);
  }

  /**
   * Create a user at the database creation.
   * @returns The user created (Promise).
   */
  /* istanbul ignore next */
  public async seed() {
    return this.authClient.send('seed', {});
  }

  findUserByEmail(mail: string) {
    return this.authClient.send('findUserByEmail', mail);
  }
}
