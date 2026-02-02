import { Test, TestingModule } from '@nestjs/testing';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { CreateUserDto } from '../users/dtos/create-user.dto';
import { SignInDto } from '../users/dtos/sign-in.dto';

describe('AuthController', () => {
  let controller: AuthController;
  let authService: AuthService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AuthController],
      providers: [
        {
          provide: AuthService,
          useValue: {
            signIn: jest.fn(),
            register: jest.fn(),
          },
        },
      ],
    }).compile();

    controller = module.get<AuthController>(AuthController);
    authService = module.get<AuthService>(AuthService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('signIn', () => {
    it('should return a token when credentials are valid', async () => {
      const mockSignInDto: SignInDto = {
        email: 'test@mail.com',
        password: 'test123',
      };
      const mockToken = {
        'access-token': 'token_123',
      };
      jest.spyOn(authService, 'signIn').mockResolvedValue(mockToken as never);

      const result = await controller.signIn(mockSignInDto);
      expect(authService.signIn).toHaveBeenCalledWith(mockSignInDto);
      expect(result).toEqual(mockToken);
    });
  });

  describe('register', () => {
    it('should return a user object when registration is successful', async () => {
      const mockCreateUserDto: CreateUserDto = {
        firstName: 'newUser',
        lastName: 'newUser',
        password: 'password123',
        email: 'test@test.com',
      };
      const mockUser = {
        ...mockCreateUserDto,
        idUser: 1,
        createdAt: new Date(),
      };
      jest.spyOn(authService, 'register').mockResolvedValue(mockUser as never);
      const result = await controller.register(mockCreateUserDto);
      expect(authService.register).toHaveBeenCalledWith(mockCreateUserDto);
      expect(result).toEqual(mockUser);
    });
  });
});
