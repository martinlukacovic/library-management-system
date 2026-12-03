import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateBookDTO } from './dto/book.create-book';
import { UpdateBookDTO } from './dto/book.update-book';
import { Prisma } from '@prisma/client';

@Injectable()
export class BookService {
  constructor(private readonly prisma: PrismaService) {}
  async getBooks() {
    const books = this.prisma.book.findMany({
      where: { deletedAt: null },
      include: {
        borrows: { where: { returnDate: null }, include: { reader: true } },
      },
    });
    return books;
  }
  async getBook(id: number) {
    const book = await this.prisma.book.findUnique({
      where: { id: id, deletedAt: null },
    });
    if (!book) {
      throw new NotFoundException(`Book with id ${id} not found`);
    }
    return book;
  }
  async createBook(data: CreateBookDTO) {
    return await this.prisma.book.create({ data });
  }
  async updateBook(id: number, data: UpdateBookDTO) {
    try {
      return await this.prisma.book.update({ where: { id }, data: data });
    } catch (e) {
      if (
        e instanceof Prisma.PrismaClientKnownRequestError &&
        e.code === 'P2025'
      ) {
        throw new NotFoundException(`Book with id ${id} not found`);
      }
      throw e;
    }
  }
  async deleteBook(id: number) {
    const bookForDelete = await this.prisma.book.findFirst({
      where: { id: id, deletedAt: null },
    });
    if (!bookForDelete) {
      throw new NotFoundException('Book not found!');
    }
    if (bookForDelete.isBorrowed) {
      throw new ConflictException('Book is borrowed');
    }

    return await this.prisma.book.update({
      where: { id },
      data: { deletedAt: new Date() },
    });
  }
  async getBorrower(bookId: number) {
    const book = await this.getBook(bookId);
    if (!book) {
      throw new NotFoundException('Book not found!');
    }
    if (!book.isBorrowed) {
      throw new NotFoundException('Book is not borrowed!');
    }
    const borrow = await this.prisma.borrow.findFirst({
      where: { bookId: bookId },
      include: { reader: true },
    });

    if (!borrow) {
      throw new NotFoundException('Book not borrowed!');
    }

    const borrower = borrow.reader;
    return borrower;
  }
}
