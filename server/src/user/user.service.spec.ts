import { app } from 'firebase-admin';
import { UserRepository } from './user.repository';
import { UserService } from './user.service';

const mockUserRepo: Partial<UserRepository> = {
  findById: jest.fn(),
  findByEmail: jest.fn(),
  create: jest.fn(),
  update: jest.fn(),
  delete: jest.fn(),
};

const mockFirebaseApp = {
  storage: () => ({
    bucket: () => ({
      file: () => ({
        save: jest.fn().mockResolvedValue(undefined),
        makePublic: jest.fn().mockResolvedValue(undefined),
        publicUrl: jest.fn().mockReturnValue('http://mocked-url'),
      }),
    }),
  }),
} as unknown as app.App;

describe('UserService', () => {
  beforeEach(() => {
    userService = new UserService(
      mockUserRepo as UserRepository,
      mockFirebaseApp,
    );
  });

  let userService: UserService;

  describe('findUserById', () => {
    it('should return user by id', async () => {
      const mockUser = {
        id: '123',
        firstName: 'John',
        lastName: 'Doe',
        email: 'john@example.com',
      };

      (mockUserRepo.findById as jest.Mock).mockResolvedValue(mockUser);

      const result = await userService.findUserById('123');

      expect(result).toEqual(mockUser);
      expect(mockUserRepo.findById).toHaveBeenCalledWith('123');
    });

    it('should throw NotFoundException if user does not exist', async () => {
      (mockUserRepo.findById as jest.Mock).mockResolvedValue(null);

      await expect(userService.findUserById('nonexistent-id')).rejects.toThrow(
        'User with id nonexistent-id does not exist',
      );

      expect(mockUserRepo.findById).toHaveBeenCalledWith('nonexistent-id');
    });

    it('should propagate unexpected errors', async () => {
      const error = new Error('Database error');
      (mockUserRepo.findById as jest.Mock).mockRejectedValue(error);

      await expect(userService.findUserById('123')).rejects.toThrow(error);

      expect(mockUserRepo.findById).toHaveBeenCalledWith('123');
    });
  });
});
