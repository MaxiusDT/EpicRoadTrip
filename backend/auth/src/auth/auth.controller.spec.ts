import { Test, TestingModule } from '@nestjs/testing';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { CreateUserDto } from '../users/dtos/create-user.dto';
import { SignInDto } from '../users/dtos/sign-in.dto';

describe('AuthController', () => {
  let controller: AuthController;
  let authService: AuthService;

  beforeEach(async () => {
    const mockAuthService = {
      register: jest.fn((dto: CreateUserDto) =>
        Promise.resolve({ idUser: 1, ...dto }),
      ),
      signIn: jest.fn((dto: SignInDto) =>
        Promise.resolve({ access_token: 'token' }),
      ),
    };

    const module: TestingModule = await Test.createTestingModule({
      controllers: [AuthController],
      providers: [{ provide: AuthService, useValue: mockAuthService }],
    }).compile();

    controller = module.get<AuthController>(AuthController);
    authService = module.get<AuthService>(AuthService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('register should call AuthService.register with the right parameters and return expected result', async () => {
    const createUserDto: CreateUserDto = {
      firstName: 'John',
      lastName: 'Doe',
      email: 'john@example.com',
      password: 'strongPassword123',
    };
    const result = await controller.register(createUserDto);
    expect(authService.register).toHaveBeenCalledWith(createUserDto);
    expect(result).toEqual({ idUser: 1, ...createUserDto });
  });

  it('signIn should call AuthService.signIn with the right parameters and return expected result', async () => {
    const signInDto: SignInDto = {
      email: 'john@example.com',
      password: 'strongPassword123',
    };
    const result = await controller.signIn(signInDto);
    expect(authService.signIn).toHaveBeenCalledWith(signInDto);
    expect(result).toEqual({ access_token: 'token' });
  });
});
