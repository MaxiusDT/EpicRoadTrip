import { Get, Body, Req, Controller, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { SignInDto } from '../users/dtos/sign-in.dto';
import { MessagePattern } from '@nestjs/microservices';
import { CreateUserDto } from '../users/dtos/create-user.dto';
import { GoogleOauthGuard } from './guards/google-oauth.guard';
import { AuthGuard } from '@nestjs/passport';

/**
 * Controller for Auth
 * @class AuthController
 * @constructor AuthController constructor
 * @param {AuthService} authService AuthService instance
 * @method register - Register a user.
 * @method signIn - Sign in a user.
 */
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) { }

  /**
   * Register a user.
   * @param createUserDto - The user's informations.
   * @returns The user created (Promise).
   */
  @MessagePattern('register')
  async register(@Body() createUserDto: CreateUserDto) {
    console.log('Registering user:', createUserDto.email);
    return this.authService.register(createUserDto);
  }

  /**
   * Sign in a user.
   * @param signInDto - The user credentials value.
   * @returns A new valid token (Promise) or an UnauthorizedException.
   */
  @MessagePattern('sign_in')
  async signIn(signInDto: SignInDto) {
    return this.authService.signIn(signInDto);
  }

  @Get('google')
  async googleAuth(@Req() req) {
    console.log('googleAuth');
  }

  // @MessagePattern('google')
  // async googleAuth( ) {
  //   console.log('googleAuth');
  // }

  @MessagePattern('google_callback')
  async googleAuthRedirect(@Req() req: Request){
    return this.authService.googleAuthRedirect(req);
  }
}
