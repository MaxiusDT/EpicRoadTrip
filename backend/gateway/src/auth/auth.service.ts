import { Inject, Injectable } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { CreateUserDto } from 'src/users/dtos/create-user.dto';
import { SignInDto } from '../users/dtos/sign-in.dto';
import { UserDto } from '../users/dtos/user-register-promise.dto';
import { Observable } from 'rxjs';
/**
 * Service for Auth.
 * @class AuthService
 * @constructor AuthService constructor
 * @param {ClientProxy} authClient ClientProxy instance
 * @param {ClientProxy} bookingClient ClientProxy instance
 * @param {ClientProxy} eventClient ClientProxy instance
 * @method signIn - Sign in a user
 * @method register - Register a user
 */
@Injectable()
export class AuthService {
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
  signIn(signInDto: SignInDto) {
    return this.authClient.send('sign_in', signInDto);
  }

  /**
   * Register a user.
   * @param createUserDto - The user's informations.
   * @returns The user created (Promise).
   */
  register(createUserDto: CreateUserDto): Observable<UserDto> {
    return this.authClient.send('register', createUserDto);
  }

  googleAuth(req: Request) {
    try {
      console.log(`URL Requested: ${req.url}`);
      console.log(`HTTP Method: ${req.method}`);
      console.log(`Headers: ${JSON.stringify(req.headers)}`);
      return this.authClient.send('google', req);
    } catch (error) {
      console.log(error);
    }
  }

  googleAuthRedirect() {
    return this.authClient.send('google_callback', {});
  }
}
