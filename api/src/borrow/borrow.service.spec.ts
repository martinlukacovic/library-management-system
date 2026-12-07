import { Test } from '@nestjs/testing';
import { ConflictException, NotFoundException } from '@nestjs/common';
import { BorrowService } from './borrow.service';
import { PrismaService } from '../prisma/prisma.service';

describe('BorrowService', () => {
  let service: BorrowService;

  // 1) Falošná Prisma – len metódy, ktoré service používa
  const prismaMock = {
    book: { findUnique: jest.fn(), update: jest.fn() },
    reader: { findUnique: jest.fn() },
    borrow: {
      findMany: jest.fn(),
      findFirst: jest.fn(),
      create: jest.fn(),
      update: jest.fn(),
    },
  };

  // 2) Pred každým testom vytvor čistý service s mockom
  beforeEach(async () => {
    const module = await Test.createTestingModule({
      providers: [
        BorrowService,
        { provide: PrismaService, useValue: prismaMock },
      ],
    }).compile();

    service = module.get(BorrowService);
    jest.resetAllMocks();
  });

  // 3) Testy pre borrowBook
  describe('getBorrows', () => {
    it('returns a list of borrows', async () => {
      const mockBorrows = [
        { id: 1, bookId: 1, readerId: 'EA123456' },
        { id: 2, bookId: 2, readerId: 'EA654321' },
      ];
      prismaMock.borrow.findMany.mockResolvedValue(mockBorrows);

      const result = await service.getBorrows();

      expect(result).toEqual(mockBorrows);
      expect(prismaMock.borrow.findMany).toHaveBeenCalledWith({
        include: { book: { include: { borrows: true } }, reader: true },
      });
    });
  });
  describe('borrowBook', () => {
    it('throws NotFoundException when book does not exist', async () => {
      // Arrange
      prismaMock.book.findUnique.mockResolvedValue(null);
      prismaMock.reader.findUnique.mockResolvedValue({
        IDCardNumber: 'EA123456',
      });

      // Act
      const result = service.borrowBook({ bookId: 999, readerId: 'EA123456' });

      // Assert
      await expect(result).rejects.toThrow(NotFoundException);
      expect(prismaMock.borrow.create).not.toHaveBeenCalled();
    });

    it('throws ConflictException when book is already borrowed', async () => {
      prismaMock.book.findUnique.mockResolvedValue({ id: 1, isBorrowed: true });

      const result = service.borrowBook({ bookId: 1, readerId: 'EA123456' });

      await expect(result).rejects.toThrow(ConflictException);
      expect(prismaMock.borrow.create).not.toHaveBeenCalled();
    });

    it('throws NotFoundException when reader does not exist', async () => {
      prismaMock.reader.findUnique.mockResolvedValue(null);
      prismaMock.book.findUnique.mockResolvedValue({
        id: 1,
        isBorrowed: false,
      });

      const result = service.borrowBook({ bookId: 1, readerId: 'EA123456' });

      await expect(result).rejects.toThrow(NotFoundException);
      expect(prismaMock.borrow.create).not.toHaveBeenCalled();
    });
    it('successfully borrows a book', async () => {
      prismaMock.book.findUnique.mockResolvedValue({
        id: 1,
        isBorrowed: false,
      });
      prismaMock.reader.findUnique.mockResolvedValue({
        IDCardNumber: 'EA123456',
      });
      prismaMock.book.update.mockResolvedValue({ id: 1, isBorrowed: true });
      prismaMock.borrow.create.mockResolvedValue({
        id: 1,
        bookId: 1,
        readerId: 'EA123456',
      });

      const result = await service.borrowBook({
        bookId: 1,
        readerId: 'EA123456',
      });

      expect(result).toEqual({
        id: 1,
        bookId: 1,
        readerId: 'EA123456',
      });
      expect(prismaMock.book.update).toHaveBeenCalledWith({
        where: { id: 1 },
        data: { isBorrowed: true },
      });
      expect(prismaMock.borrow.create).toHaveBeenCalledWith({
        data: { bookId: 1, readerId: 'EA123456' },
        include: { reader: true, book: true },
      });
    });
  });

  describe('returnBook', () => {
    it("throws NotFoundException when book doesn't exist", async () => {
      prismaMock.book.findUnique.mockResolvedValue(null);

      const result = service.returnBook(999);

      await expect(result).rejects.toThrow(NotFoundException);
      expect(prismaMock.borrow.create).not.toHaveBeenCalled();
    });

    it("throws ConflictException when book isn't borrowed", async () => {
      prismaMock.book.findUnique.mockResolvedValue({
        id: 1,
        isBorrowed: false,
      });
      prismaMock.borrow.findFirst.mockResolvedValue(null);

      const result = service.returnBook(1);

      await expect(result).rejects.toThrow(ConflictException);
      expect(prismaMock.borrow.update).not.toHaveBeenCalled();
    });
    it('successfully returns a book', async () => {
      prismaMock.book.findUnique.mockResolvedValue({
        id: 1,
        isBorrowed: true,
      });
      prismaMock.borrow.findFirst.mockResolvedValue({
        bookId: 1,
        returnDate: null,
        id: 1,
      });
      prismaMock.book.update.mockResolvedValue({ id: 1, isBorrowed: false });
      prismaMock.borrow.update.mockResolvedValue({
        bookId: 1,
        returnDate: new Date(),
        id: 1,
      });

      const result = await service.returnBook(1);

      expect(result).toEqual({
        bookId: 1,
        returnDate: expect.any(Date),
        id: 1,
      });
      expect(prismaMock.book.update).toHaveBeenCalledWith({
        where: { id: 1 },
        data: { isBorrowed: false },
      });
      expect(prismaMock.borrow.update).toHaveBeenCalledWith({
        where: { id: 1 },
        data: { returnDate: expect.any(Date) },
      });
    });
  });
});
