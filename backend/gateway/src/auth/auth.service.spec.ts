import { Test, TestingModule } from '@nestjs/testing';
import { AuthService } from './auth.service';
import { ClientProxy } from '@nestjs/microservices';
import { CreateUserDto } from 'src/users/dtos/create-user.dto';
import { SignInDto } from '../users/dtos/sign-in.dto';
import { of } from 'rxjs';

describe('AuthService', () => {
  let authService: AuthService;
  let authClientMock: ClientProxy;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        {
          provide: 'AUTH',
          useValue: {
            send: jest.fn(),
          },
        },
        {
          provide: 'BOOKING',
          useValue: {}, // Si nécessaire, ajouter des mocks
        },
        {
          provide: 'EVENT',
          useValue: {}, // Si nécessaire, ajouter des mocks
        },
      ],
    }).compile();

    authService = module.get<AuthService>(AuthService);
    authClientMock = module.get<ClientProxy>('AUTH');
  });

  it('should be defined', () => {
    expect(authService).toBeDefined();
  });

  describe('signIn', () => {
    it('should call send on the authClient with the correct parameters', async () => {
      const mockSignInDto: SignInDto = {
        email: 'user@mail.com',
        password: 'pass',
      };
      const tokenMock = 'token_123';
      jest.spyOn(authClientMock, 'send').mockReturnValue(of(tokenMock));

      const result = await authService.signIn(mockSignInDto).toPromise();

      expect(authClientMock.send).toHaveBeenCalledWith(
        'sign_in',
        mockSignInDto,
      );
      expect(result).toEqual(tokenMock);
    });
  });

  describe('register', () => {
    it('should send a registration message with CreateUserDto and return UserDto', async () => {
      const mockCreateUserDto: CreateUserDto = {
        firstName: 'newUser',
        lastName: 'newUser',
        email: 'new@user.com',
        password: 'password123',
      };
      const userMock = {
        username: 'newUser',
        email: 'new@user.com',
        id: 1,
        createdAt: new Date(),
      };
      jest.spyOn(authClientMock, 'send').mockReturnValue(of(userMock));

      const result = await authService.register(mockCreateUserDto).toPromise();

      expect(authClientMock.send).toHaveBeenCalledWith(
        'register',
        mockCreateUserDto,
      );
      expect(result).toEqual(userMock);
    });
  });
});
