import { Body, Controller, HttpStatus, Post } from '@nestjs/common';
import { SignInDto } from '../users/dtos/sign-in.dto';
import { AuthService } from './auth.service';
import { CreateUserDto } from '../users/dtos/create-user.dto';
import {
  ApiBearerAuth,
  ApiBody,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';

/**
 * Controller for Auth
 * @class AuthController
 * @constructor AuthController constructor
 * @param {AuthService} authService AuthService instance
 * @method register - Register a user.
 * @method signIn - Sign in a user.
 */
@Controller('auth')
@ApiTags('Auth')
@ApiBearerAuth('JWT-auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  /**
   * Sign in a user.
   * @param signInDto - The user credentials value.
   * @returns A new valid token (Promise) or an UnauthorizedException.
   */
  @Post('sign-in')
  @ApiResponse({
    status: HttpStatus.CREATED,
    description: 'The user as been successfully logged.',
  })
  @ApiOperation({ summary: 'Login a user', tags: ['Creation'] })
  @ApiBody({
    type: SignInDto,
    description: 'Json structure for user object sign in',
  })
  async signIn(@Body() signInDto: SignInDto) {
    return this.authService.signIn(signInDto);
  }

  /**
   * Register a user.
   * @param createUserDto - The user's informations.
   * @returns The user created (Promise).
   */
  @Post('register')
  @ApiOperation({ summary: 'Register a user', tags: ['Creation'] })
  @ApiBody({
    type: CreateUserDto,
    description: 'Json structure for user object register',
  })
  @ApiResponse({
    status: HttpStatus.CREATED,
    description: 'The user as been successfully created.',
  })
  async register(@Body() createUserDto: CreateUserDto) {
    return this.authService.register(createUserDto);
  }

  @Get('google')
  async googleAuth(@Req() req) {
    return this.authService.googleAuth(req);
  }

  @Get('google/callback')
  async googleAuthRedirect() {
    return this.authService.googleAuthRedirect();
  }
}
