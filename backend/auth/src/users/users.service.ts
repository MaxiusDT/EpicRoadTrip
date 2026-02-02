import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DeleteResult, Repository } from 'typeorm';
import { CreateUserDto } from './dtos/create-user.dto';
import { UpdateUserDto } from './dtos/update-user.dto';
import { User } from './entities/user.entity';
import * as bcrypt from 'bcrypt';

/**
 * Service for Users.
 * @class UsersService
 * @constructor UsersService constructor
 * @param {Repository<Users>} usersRepository Repository instance for Users
 * @method create - Create a user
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
    @InjectRepository(User)
    private usersRepository: Repository<User>,
  ) {}

  /**
   * Create a user.
   * @param createUserDto - The user's informations.
   * @returns The created user (Promise).
   */
  async create(createUserDto: CreateUserDto): Promise<Omit<User, 'password'>> {
    try {
      console.log('Creating user in the database:', createUserDto.email);
      const salt = await bcrypt.genSalt();
      const hashedPassword = await bcrypt.hash(createUserDto.password, salt);

      const user = this.usersRepository.create({
        ...createUserDto,
        password: hashedPassword,
      });

      const createdUser = await this.usersRepository.save(user);
      console.log('User saved to database:', createdUser.email);
      delete createdUser.password;
      return createdUser;
    } catch (error) {
      console.error('Failed to create user:', error);
      throw error;
    }
  }

  /**
   * Find all users.
   * @returns All the users (Promise).
   */
  getAllUsers(): Promise<User[]> {
    return this.usersRepository.find();
  }

  /**
   * Find a user by his id.
   * @param idUser - The id of the user to find.
   * @returns The user found by his id (Promise).
   */
  getUserById(idUser: number): Promise<User | null> {
    return this.usersRepository.findOneBy({ idUser });
  }

  /**
   * Find a user by his email.
   * @param email - The email of the user to find
   * @returns The user found by his email (Promise).
   */
  getUserByEmail(email: string): Promise<User | null> {
    return this.usersRepository.findOneBy({ email });
  }

  /**
   * Update a user found by his id.
   * @param data: { idUser: number; updateUserDto: UpdateUserDto}
   * @returns The user with 'idUser' updated with Dto values (Promise).
   */
  async updateUserById(
    idUser: number,
    updateUserDto: UpdateUserDto,
  ): Promise<User> {
    try {
      const user = await this.getUserById(idUser);
      const { password } = updateUserDto;

      if (password) {
        const salt = await bcrypt.genSalt();
        updateUserDto.password = await bcrypt.hash(password, salt);
      }
      return this.usersRepository.save({ ...user, ...updateUserDto });
    } catch (error) {
      throw new Error(error.message);
    }
  }

  /**
   * Delete a user found by hos id.
   * @param idUser - The id of the user to delete.
   * @returns Nothing if the user has been deleted or a 404 error if the user was not found.
   */
  async removeById(idUser: number): Promise<DeleteResult> {
    return await this.usersRepository.delete(idUser);
  }

  /**
   * Create a user at the database creation.
   * @returns The user created (Promise).
   */
  /* istanbul ignore next */
  public async seed() {
    const saltAdmin = await bcrypt.genSalt();
    const hashAdmin = await bcrypt.hash('testPwd123!', saltAdmin);

    const admin = this.usersRepository.create({
      firstName: 'Olivier',
      lastName: 'Fambol',
      email: 'olivier.fambol@gmail.gg',
      password: hashAdmin,
    });

    await this.usersRepository.insert([admin]);
  }

  findUserByMail(email: string): Promise<User> {
    return this.usersRepository.findOne({
      where: {
        email,
      },
    });
  }
}
