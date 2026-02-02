import { Test, TestingModule } from '@nestjs/testing';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';
import { AuthGuard } from '../auth/auth.guard';
import { UpdateUserDto } from './dtos/update-user.dto';

describe('UsersController', () => {
  let controller: UsersController;
  let service: UsersService;

  beforeEach(async () => {
    // Mock AuthGuard to bypass authorization checks
    const mockAuthGuard = {
      canActivate: jest.fn(() => true),
    };

    const module: TestingModule = await Test.createTestingModule({
      controllers: [UsersController],
      providers: [
        {
          provide: UsersService,
          useValue: {
            getAllUsers: jest.fn(),
            getUserById: jest.fn(),
            updateUserById: jest.fn(),
            removeById: jest.fn(),
          },
        },
      ],
    })
      .overrideGuard(AuthGuard)
      .useValue(mockAuthGuard) // Utilisation du mock du guard
      .compile();

    controller = module.get<UsersController>(UsersController);
    service = module.get<UsersService>(UsersService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('getAllUsers', () => {
    it('should call usersService.getAllUsers and return a list of users', () => {
      const mockUsers = [
        {
          idUser: 1,
          firstName: 'John',
          lastName: 'Doe',
          email: 'john.doe@example.com',
        },
      ];
      jest.spyOn(service, 'getAllUsers').mockReturnValue(mockUsers as any);

      const result = controller.getAllUsers();

      expect(service.getAllUsers).toHaveBeenCalled();
      expect(result).toEqual(mockUsers);
    });
  });

  describe('getUserById', () => {
    it('should call usersService.getUserById and return a single user', () => {
      const mockUser = {
        idUser: 1,
        firstName: 'Jane',
        lastName: 'Doe',
        email: 'jane.doe@example.com',
      };
      jest.spyOn(service, 'getUserById').mockReturnValue(mockUser as any);

      const result = controller.getUserById({ idUser: 1 });

      expect(service.getUserById).toHaveBeenCalledWith(1);
      expect(result).toEqual(mockUser);
    });
  });

  describe('updateUserById', () => {
    it('should call usersService.updateUserById and return the updated user', () => {
      const mockUpdateUserDto: UpdateUserDto = {
        firstName: 'UpdatedJane',
        lastName: 'UpdatedDoe',
        email: 'jane.doe@example.com',
        password: 'passworrd',
      };
      const updatedUser = {
        idUser: 1,
        firstName: 'UpdatedJane',
        lastName: 'UpdatedDoe',
        email: 'jane.doe@example.com',
      };

      jest.spyOn(service, 'updateUserById').mockReturnValue(updatedUser as any);

      const result = controller.updateUserById(
        { idUser: 1 },
        mockUpdateUserDto,
      );

      expect(service.updateUserById).toHaveBeenCalledWith(1, mockUpdateUserDto);
      expect(result).toEqual(updatedUser);
    });
  });

  describe('removeById', () => {
    it('should call usersService.removeById and return a success message', () => {
      const mockUserId = 1;
      const expectedResponse = 'User deleted successfully';

      jest
        .spyOn(service, 'removeById')
        .mockReturnValue(expectedResponse as any);

      const result = controller.removeById({ idUser: mockUserId });

      expect(service.removeById).toHaveBeenCalledWith(mockUserId);
      expect(result).toEqual(expectedResponse);
    });
  });
});
