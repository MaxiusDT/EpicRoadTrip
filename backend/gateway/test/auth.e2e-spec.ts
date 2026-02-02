import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, HttpStatus } from '@nestjs/common';
import * as request from 'supertest';
import { AppModule } from '../src/app.module'; // Assurez-vous que le chemin est correct
import { UsersService } from '../src/users/users.service';
import { firstValueFrom } from 'rxjs';

describe('AuthController (e2e)', () => {
  let app: INestApplication;
  let usersService: UsersService;
  const testUserEmail = generateUniqueEmail();

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    usersService = moduleFixture.get<UsersService>(UsersService);
    await app.init();
  });

  afterAll(async () => {
    await removeTestUserIfExists(usersService, testUserEmail);
    await app.close();
  });

  // Fonction pour générer un email unique
  function generateUniqueEmail() {
    const randomPart =
      Date.now().toString() + Math.random().toString().slice(2, 11);
    return `john.doe+${randomPart}@example.com`;
  }

  async function removeTestUserIfExists(service: UsersService, email: string) {
    try {
      const user = await firstValueFrom(service.findUserByEmail(email));
      if (user) {
        console.log('User found, removing:', user);
        await service.removeById(user.idUser);
        console.log(`User ${user.idUser} removed successfully.`);
      } else {
        console.log('No user found to remove.');
      }
    } catch (error) {
      console.error('Error during user cleanup:', error);
    }
  }

  it('should register and then sign in a user', async () => {
    const newUser = {
      firstName: 'John',
      lastName: 'Doe',
      email: generateUniqueEmail(),
      password: 'password123',
    };

    // Register user
    const registerResponse = await request(app.getHttpServer())
      .post('/auth/register')
      .send(newUser)
      .expect(HttpStatus.CREATED);

    expect(registerResponse.body).toMatchObject({
      firstName: newUser.firstName,
      lastName: newUser.lastName,
      email: newUser.email,
      idUser: expect.any(Number),
    });

    console.log('User registered:', registerResponse.body);

    // Sign in user
    const signInData = {
      email: newUser.email,
      password: newUser.password,
    };

    const signInResponse = await request(app.getHttpServer())
      .post('/auth/sign-in')
      .send(signInData)
      .expect(HttpStatus.CREATED);

    expect(signInResponse.body).toHaveProperty('access_token');
    console.log(
      'User signed in with access token:',
      signInResponse.body.access_token,
    );
  });
});
