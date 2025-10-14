import {
  Firestore,
  WriteBatch,
  DocumentSnapshot,
  CollectionReference,
  DocumentReference,
} from 'firebase-admin/firestore';
import { UserRepository } from './user.repository';
import { UserService } from './user.service';

const mockUserRepo: Partial<UserRepository> = {
  findById: jest.fn(),
  findByEmail: jest.fn(),
  create: jest.fn(),
  update: jest.fn(),
  delete: jest.fn(),
};

const mockDocRef: Partial<DocumentReference> = {
  id: 'docId',
  path: 'users/docId',
};

const mockBatch: Partial<WriteBatch> = {
  delete: jest.fn(),
  commit: jest.fn().mockResolvedValue(undefined),
};

const mockCollection: Partial<CollectionReference> = {
  doc: jest.fn(() => mockDocRef as DocumentReference),
  where: jest.fn().mockReturnThis(),
  get: jest.fn().mockResolvedValue({
    forEach: jest.fn(() => []),
  } as Partial<DocumentSnapshot>),
};

// Mock Firestore
const mockDb: Partial<Firestore> = {
  collection: jest.fn(() => mockCollection as CollectionReference),
  batch: jest.fn(() => mockBatch as WriteBatch),
};

describe('UserService', () => {
  beforeEach(() => {
    userService = new UserService(
      mockDb as Firestore,
      mockUserRepo as UserRepository,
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
