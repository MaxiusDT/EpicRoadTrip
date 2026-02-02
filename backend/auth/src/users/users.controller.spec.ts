import { Test, TestingModule } from '@nestjs/testing';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';
import { CreateUserDto } from './dtos/create-user.dto';
import { UpdateUserDto } from './dtos/update-user.dto';

describe('UsersController', () => {
  let controller: UsersController;
  let usersService: UsersService;

  beforeEach(async () => {
    const mockUsersService = {
      create: jest.fn(),
      getAllUsers: jest.fn(),
      getUserById: jest.fn(),
      updateUserById: jest.fn(),
      removeById: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      controllers: [UsersController],
      providers: [{ provide: UsersService, useValue: mockUsersService }],
    }).compile();

    controller = module.get<UsersController>(UsersController);
    usersService = module.get<UsersService>(UsersService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should create a user', async () => {
    const dto = new CreateUserDto();
    await controller.create(dto);
    expect(usersService.create).toHaveBeenCalledWith(dto);
  });

  it('should get all users', async () => {
    await controller.getAllUsers();
    expect(usersService.getAllUsers).toHaveBeenCalled();
  });

  it('should get a user by id', async () => {
    const idUser = 1;
    await controller.getUserById(idUser);
    expect(usersService.getUserById).toHaveBeenCalledWith(idUser);
  });

  it('should update a user by id', async () => {
    const idUser = 1;
    const dto = new UpdateUserDto();
    await controller.updateUserById({ idUser, updateUserDto: dto });
    expect(usersService.updateUserById).toHaveBeenCalledWith(idUser, dto);
  });

  it('should remove a user by id', async () => {
    const idUser = 1;
    await controller.removeById(idUser);
    expect(usersService.removeById).toHaveBeenCalledWith(idUser);
  });
});
