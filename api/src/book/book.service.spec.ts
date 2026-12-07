import { ConflictException, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { BookService } from './book.service';
import { Test } from '@nestjs/testing/test';

describe('BookService', () => {
  let service: BookService;

  const prismaMock = {
    book: {
      findMany: jest.fn(),
      findUnique: jest.fn(),
      create: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
      findFirst: jest.fn(),
    },
    borrow: {
      findFirst: jest.fn(),
    },
  };

  beforeEach(async () => {
    const module = await Test.createTestingModule({
      providers: [
        BookService,
        { provide: PrismaService, useValue: prismaMock },
      ],
    }).compile();

    service = module.get(BookService);
    jest.resetAllMocks();
  });

  describe('getBooks', () => {
    it('returns a list of books', async () => {
      const mockBooks = [
        { id: 1, title: 'Book 1', author: 'Author 1' },
        { id: 2, title: 'Book 2', author: 'Author 2' },
      ];
      prismaMock.book.findMany.mockResolvedValue(mockBooks);

      const result = await service.getBooks();

      expect(result).toEqual(mockBooks);
      expect(prismaMock.book.findMany).toHaveBeenCalledWith({
        where: { deletedAt: null },
        include: {
          borrows: { where: { returnDate: null }, include: { reader: true } },
        },
      });
    });
    it('returns an empty list when no books are found', async () => {
      prismaMock.book.findMany.mockResolvedValue([]);

      const result = await service.getBooks();

      expect(result).toEqual([]);
      expect(prismaMock.book.findMany).toHaveBeenCalledWith({
        where: { deletedAt: null },
        include: {
          borrows: { where: { returnDate: null }, include: { reader: true } },
        },
      });
    });
  });
  describe('getBook', () => {
    it('returns a book when found', async () => {
      const mockBook = { id: 1, title: 'Book 1', author: 'Author 1' };
      prismaMock.book.findUnique.mockResolvedValue(mockBook);

      const result = await service.getBook(1);

      expect(result).toEqual(mockBook);
      expect(prismaMock.book.findUnique).toHaveBeenCalledWith({
        where: { id: 1, deletedAt: null },
      });
    });

    it('throws NotFoundException when book is not found', async () => {
      prismaMock.book.findUnique.mockResolvedValue(null);

      const result = service.getBook(999);

      await expect(result).rejects.toThrow(NotFoundException);
      expect(prismaMock.book.findUnique).toHaveBeenCalledWith({
        where: { id: 999, deletedAt: null },
      });
    });
  });
  describe('createBook', () => {
    it('creates a new book', async () => {
      const mockBookData = { title: 'Book 1', author: 'Author 1' };
      prismaMock.book.create.mockResolvedValue(mockBookData);
      const result = await service.createBook(mockBookData);

      expect(result).toEqual(mockBookData);
      expect(prismaMock.book.create).toHaveBeenCalledWith({
        data: mockBookData,
      });
    });
  });
  describe('updateBook', () => {
    it('updates an existing book', async () => {
      const mockBookData = { title: 'Updated Book', author: 'Updated Author' };
      prismaMock.book.update.mockResolvedValue(mockBookData);

      const result = await service.updateBook(1, mockBookData);
      expect(result).toEqual(mockBookData);
      expect(prismaMock.book.update).toHaveBeenCalledWith({
        where: { id: 1 },
        data: mockBookData,
      });
    });

    it('throws NotFoundException when book is not found', async () => {
      const mockBookData = { title: 'Updated Book', author: 'Updated Author' };
      prismaMock.book.update.mockRejectedValue(new NotFoundException());

      const result = service.updateBook(999, mockBookData);

      await expect(result).rejects.toThrow(NotFoundException);
      expect(prismaMock.book.update).toHaveBeenCalledWith({
        where: { id: 999 },
        data: mockBookData,
      });
    });

    describe('deleteBook', () => {
      it('deletes an existing book', async () => {
        const mockBookData = { title: 'Book 1', author: 'Author 1' };
        prismaMock.book.findFirst.mockResolvedValue({
          id: 1,
          isBorrowed: false,
        });
        prismaMock.book.update.mockResolvedValue(mockBookData);

        const result = await service.deleteBook(1);
        expect(result).toEqual(mockBookData);
        expect(prismaMock.book.update).toHaveBeenCalledWith({
          where: { id: 1 },
          data: { deletedAt: expect.any(Date) },
        });
      });

      it('throws NotFoundException when book is not found', async () => {
        prismaMock.book.update.mockRejectedValue(new NotFoundException());

        const result = service.deleteBook(999);

        await expect(result).rejects.toThrow(NotFoundException);
        expect(prismaMock.book.update).not.toHaveBeenCalled();
      });
      it('throws ConflictException when book is borrowed', async () => {
        prismaMock.book.findFirst.mockResolvedValue({
          id: 1,
          isBorrowed: true,
        });
        const result = service.deleteBook(1);

        await expect(result).rejects.toThrow(ConflictException);
        expect(prismaMock.book.update).not.toHaveBeenCalled();
      });
    });
    describe('getBorrower', () => {
      it('returns the borrower of a book', async () => {
        const mockBook = { id: 1, isBorrowed: true };
        const mockBorrow = {
          bookId: 1,
          reader: { IDCardNumber: 'reader123', name: 'Reader Name' },
        };
        prismaMock.book.findUnique.mockResolvedValue(mockBook);
        prismaMock.borrow.findFirst.mockResolvedValue(mockBorrow);

        const result = await service.getBorrower(1);

        expect(result).toEqual(mockBorrow.reader);
        expect(prismaMock.book.findUnique).toHaveBeenCalledWith({
          where: { id: 1, deletedAt: null },
        });
        expect(prismaMock.borrow.findFirst).toHaveBeenCalledWith({
          where: { bookId: 1 },
          include: { reader: true },
        });
      });
      it('throws NotFoundException when book is not found', async () => {
        prismaMock.book.findUnique.mockResolvedValue(null);

        const result = service.getBorrower(999);

        await expect(result).rejects.toThrow(NotFoundException);
        expect(prismaMock.borrow.findFirst).not.toHaveBeenCalled();
      });
      it('throws NotFoundException when book is not borrowed', async () => {
        const mockBook = { id: 1, isBorrowed: false };
        prismaMock.book.findUnique.mockResolvedValue(mockBook);

        const result = service.getBorrower(1);

        await expect(result).rejects.toThrow(NotFoundException);
        expect(prismaMock.borrow.findFirst).not.toHaveBeenCalled();
      });
      it('throws NotFoundException when borrow record is not found', async () => {
        const mockBook = { id: 1, isBorrowed: true };
        prismaMock.book.findUnique.mockResolvedValue(mockBook);
        prismaMock.borrow.findFirst.mockResolvedValue(null);

        const result = service.getBorrower(1);

        await expect(result).rejects.toThrow(NotFoundException);
        expect(prismaMock.borrow.findFirst).toHaveBeenCalledWith({
          where: { bookId: 1 },
          include: { reader: true },
        });
      });
    });
  });
});
