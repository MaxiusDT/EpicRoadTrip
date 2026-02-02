import { Test, TestingModule } from '@nestjs/testing';
import { ClientProxy } from '@nestjs/microservices';
import { UsersService } from './users.service';
import { CreateUserDto } from './dtos/create-user.dto';
import { UpdateUserDto } from './dtos/update-user.dto';

describe('UsersService', () => {
  let service: UsersService;
  let authClientMock: ClientProxy;
  let bookingClientMock: ClientProxy;
  let eventClientMock: ClientProxy;

  beforeEach(async () => {
    authClientMock = {
      send: jest.fn(),
    } as unknown as ClientProxy;

    bookingClientMock = {
      send: jest.fn(),
    } as unknown as ClientProxy;

    eventClientMock = {
      send: jest.fn(),
    } as unknown as ClientProxy;

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UsersService,
        { provide: 'AUTH', useValue: authClientMock },
        { provide: 'BOOKING', useValue: bookingClientMock },
        { provide: 'EVENT', useValue: eventClientMock },
      ],
    }).compile();

    service = module.get<UsersService>(UsersService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('signIn', () => {
    it('should call authClient.send with correct arguments', () => {
      const signInDto = { email: 'test@example.com', password: 'password123' };
      service.signIn(signInDto);
      expect(authClientMock.send).toHaveBeenCalledWith('sign_in', signInDto);
    });
  });

  describe('createUser', () => {
    it('should call authClient.send with correct arguments', () => {
      const createUserDto: CreateUserDto = {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@example.com',
        password: 'password123',
      };
      service.createUser(createUserDto);
      expect(authClientMock.send).toHaveBeenCalledWith(
        'create_user',
        createUserDto,
      );
    });
  });

  describe('getAllUsers', () => {
    it('should call authClient.send with an empty object', () => {
      service.getAllUsers();
      expect(authClientMock.send).toHaveBeenCalledWith('get_all_users', {});
    });
  });

  describe('getUserById', () => {
    it('should call authClient.send with the correct user ID', () => {
      const userId = 1;
      service.getUserById(userId);
      expect(authClientMock.send).toHaveBeenCalledWith(
        'get_user_by_id',
        userId,
      );
    });
  });

  describe('updateUserById', () => {
    it('should call authClient.send with the correct arguments', () => {
      const userId = 1;
      const updateUserDto: UpdateUserDto = {
        email: 'jane@mail.com',
        password: 'password',
        firstName: 'Jane',
        lastName: 'Doe',
      };
      service.updateUserById(userId, updateUserDto);
      expect(authClientMock.send).toHaveBeenCalledWith('update_user_by_id', {
        idUser: userId,
        updateUserDto,
      });
    });
  });

  describe('removeById', () => {
    it('should call authClient.send with the correct user ID', () => {
      const userId = 1;
      service.removeById(userId);
      expect(authClientMock.send).toHaveBeenCalledWith(
        'delete_user_by_id',
        userId,
      );
    });
  });

  describe('findUserByEmail', () => {
    it('should call authClient.send with the correct email', () => {
      const email = 'test@example.com';
      service.findUserByEmail(email);
      expect(authClientMock.send).toHaveBeenCalledWith(
        'findUserByEmail',
        email,
      );
    });
  });
});
