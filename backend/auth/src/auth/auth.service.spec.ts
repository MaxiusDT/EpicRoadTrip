import { Test, TestingModule } from '@nestjs/testing';
import { AuthService } from './auth.service';
import { UsersService } from '../users/users.service';
import { JwtService } from '@nestjs/jwt';
import { SignInDto } from '../users/dtos/sign-in.dto';
import { UnauthorizedException } from '@nestjs/common';

describe('AuthService', () => {
  let service: AuthService;
  let usersServiceMock: Partial<UsersService>;
  let jwtServiceMock: Partial<JwtService>;

  beforeEach(async () => {
    usersServiceMock = {
      create: jest.fn().mockResolvedValue({ idUser: Date.now() }),
      getUserByEmail: jest.fn().mockImplementation((email) => {
        if (email === 'john@example.com') {
          return Promise.resolve({
            idUser: 2,
            email: 'john@example.com',
            firstName: 'John',
            lastName: 'Doe',
            password: 'correctPassword', // Mot de passe correct pour l'utilisateur
            validatePassword: jest.fn().mockImplementation(
              (password) => Promise.resolve(password === 'correctPassword'), // Simule une vérification de mot de passe, réussit uniquement pour "correctPassword"
            ),
          });
        }
        return Promise.resolve(null);
      }),
    };

    jwtServiceMock = {
      sign: jest.fn().mockReturnValue('testToken'),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        { provide: UsersService, useValue: usersServiceMock },
        { provide: JwtService, useValue: jwtServiceMock },
      ],
    }).compile();

    service = module.get<AuthService>(AuthService);
  });

  describe('signIn', () => {
    it('should throw UnauthorizedException for invalid email', async () => {
      const signInDto: SignInDto = {
        email: 'invalid@example.com',
        password: 'correctPassword',
      };
      await expect(service.signIn(signInDto)).rejects.toThrow(
        UnauthorizedException,
      );
    });

    it('should throw UnauthorizedException for invalid password', async () => {
      const signInDto: SignInDto = {
        email: 'john@example.com',
        password: 'wrongPassword',
      };
      await expect(service.signIn(signInDto)).rejects.toThrow(
        UnauthorizedException,
      );
    });
  });
});
