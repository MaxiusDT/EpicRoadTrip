import {
  Injectable,
  InternalServerErrorException,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { CreateUserDto } from '../users/dtos/create-user.dto';
import { PayloadDto } from '../users/dtos/payload.dto';
import { SignInDto } from '../users/dtos/sign-in.dto';
import { User } from '../users/entities/user.entity';
import { UsersService } from '../users/users.service';

/**
 * Service for Auth.
 * @class AuthService
 * @constructor AuthService constructor
 * @param UsersService usersService instance
 * @param JwtSertice jwtService instance
 * @method register - Register a user.
 * @method signIn - Sign in a user.
 */
@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
  ) {}

  /**
   * Register a user.
   * @param createUserDto - The user's informations.
   * @returns The user created (Promise).
   */
  async register(
    createUserDto: CreateUserDto,
  ): Promise<Omit<User, 'password'>> {
    try {
      console.log('Registering user:', createUserDto.email);
      const createdUser = await this.usersService.create(createUserDto);
      console.log('User created successfully:', createdUser.email);
      return createdUser;
    } catch (error) {
      console.error('Error during user registration:', error);
      throw new InternalServerErrorException('Error during user registration');
    }
  }

  /**
   * Sign in a user.
   * @param signInDto - The user credentials value.
   * @returns A new valid token (Promise) or an UnauthorizedException.
   */
  async signIn(signInDto: SignInDto): Promise<{ access_token: string }> {
    const { email, password } = signInDto;
    const user = await this.usersService.getUserByEmail(email);

    if (!user) {
      throw new UnauthorizedException('Invalid email!');
    }

    const passwordIsValid = await user.validatePassword(password);
    if (!passwordIsValid) {
      throw new UnauthorizedException('Invalid password!');
    }

    const payload: PayloadDto = {
      idUser: user.idUser,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
    };
    return { access_token: this.jwtService.sign(payload) };
  }

  async googleSignIn(email: string): Promise<{ access_token: string }> {
    const user = await this.usersService.getUserByEmail(email);

    if (!user) {
      throw new UnauthorizedException('Invalid email!');
    }

    const payload: PayloadDto = {
      idUser: user.idUser,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
    };

    return { access_token: this.jwtService.sign(payload) };
  }

  async googleAuthRedirect(req: Request) {
    console.log('req', req);
    // const token = await this.googleSignIn(email); // Pass the email to the googleSignIn method

    // res.cookie('access_token', token, {
    //   maxAge: 2592000000,
    //   sameSite: true,
    //   secure: false,
    // });

    // return res.status(HttpStatus.OK);
  }
}
