import { Test, TestingModule } from '@nestjs/testing';
import { UsersService } from './users.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { Repository } from 'typeorm';
import { DeleteResult } from 'typeorm';
import { UpdateUserDto } from './dtos/update-user.dto';

const mockRepository = {
  create: jest.fn(),
  save: jest.fn(),
  find: jest.fn(),
  findOneBy: jest.fn(),
  delete: jest.fn(),
};

describe('UsersService', () => {
  let service: UsersService;
  let repository: Repository<User>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UsersService,
        // Token du repository
        { provide: getRepositoryToken(User), useValue: mockRepository },
      ],
    }).compile();

    service = module.get<UsersService>(UsersService);
    // Récupére le repository mocké (réinitialiser les mocks ou effectuer des assertions)
    repository = module.get<Repository<User>>(getRepositoryToken(User));
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should create a new user and return that', async () => {
    const user: User = {
      idUser: 1,
      firstName: 'Test',
      lastName: 'User',
      email: 'test@example.com',
      password: 'hashedpassword',
      validatePassword: jest.fn(),
    };

    mockRepository.create.mockReturnValue(user);
    mockRepository.save.mockResolvedValue(user);

    expect(
      await service.create({
        firstName: 'Test',
        lastName: 'User',
        email: 'test@example.com',
        password: 'password',
      }),
    ).toEqual(user);
    expect(mockRepository.create).toHaveBeenCalledWith({
      firstName: 'Test',
      lastName: 'User',
      email: 'test@example.com',
      password: expect.any(String), // le mot de passe devrait être hashé, donc on ne peut pas prévoir la valeur
    });
    expect(mockRepository.save).toHaveBeenCalledWith(user);
  });

  it('should get all users', async () => {
    const users: User[] = [
      {
        idUser: 1,
        firstName: 'Test',
        lastName: 'User',
        email: 'test@example.com',
        password: 'hashedpassword',
        validatePassword: jest.fn(),
      },
      {
        idUser: 2,
        firstName: 'Another',
        lastName: 'User',
        email: 'another@example.com',
        password: 'hashedpassword',
        validatePassword: jest.fn(),
      },
    ];

    mockRepository.find.mockResolvedValue(users);

    expect(await service.getAllUsers()).toEqual(users);
    expect(mockRepository.find).toHaveBeenCalled();
  });

  it('should get a user by id', async () => {
    const user: User = {
      idUser: 1,
      firstName: 'Test',
      lastName: 'User',
      email: 'test@example.com',
      password: 'hashedpassword',
      validatePassword: jest.fn(),
    };

    mockRepository.findOneBy.mockResolvedValue(user);

    expect(await service.getUserById(1)).toEqual(user);
    expect(mockRepository.findOneBy).toHaveBeenCalledWith({ idUser: 1 });
  });

  it('should update a user by id', async () => {
    const originalUser: User = {
      idUser: 1,
      firstName: 'Test',
      lastName: 'User',
      email: 'test@example.com',
      password: 'hashedpassword',
      validatePassword: jest.fn(),
    };

    // Simule la valeur de retour pour findOneBy pour imiter le comportement de récupération d'un utilisateur existant
    mockRepository.findOneBy.mockResolvedValue(originalUser);

    // Simule la valeur de retour pour save pour imiter le comportement de mise à jour d'un utilisateur
    mockRepository.save.mockImplementation((user: User) =>
      Promise.resolve({ ...user }),
    );

    const updateUserDto: UpdateUserDto = {
      firstName: 'Updated',
      lastName: 'User',
      email: 'updated@example.com',
      password: 'newpassword',
    };

    const updatedUser = await service.updateUserById(1, updateUserDto);

    // Vérifie que les champs de l'utilisateur ont été mis à jour
    expect(updatedUser.firstName).toEqual(updateUserDto.firstName);
    expect(updatedUser.lastName).toEqual(updateUserDto.lastName);
    expect(updatedUser.email).toEqual(updateUserDto.email);
    // Comme mot de passe devrait être hashé, vérifie si la méthode save a été appelée avec un utilisateur dont les champs ont été mis à jour
    expect(mockRepository.save).toHaveBeenCalledWith(
      expect.objectContaining({
        firstName: 'Updated',
        lastName: 'User',
        email: 'updated@example.com',
        password: expect.any(String),
      }),
    );

    expect(mockRepository.findOneBy).toHaveBeenCalledWith({ idUser: 1 });
  });

  it('should remove a user by id', async () => {
    const result: DeleteResult = { raw: [], affected: 1 };

    mockRepository.delete.mockResolvedValue(result);

    expect(await service.removeById(1)).toEqual(result);
    expect(mockRepository.delete).toHaveBeenCalledWith(1);
  });
});
