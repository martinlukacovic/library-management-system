import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateBorrowDTO } from './dto/borrow.create-borrow';

@Injectable()
export class BorrowService {
  constructor(private readonly prisma: PrismaService) {}
  async getBorrows() {
    const borrows = await this.prisma.borrow.findMany({
      include: { book: { include: { borrows: true } }, reader: true },
    });
    return borrows;
  }
  async borrowBook(data: CreateBorrowDTO) {
    const { bookId, readerId } = data;
    const book = await this.prisma.book.findUnique({
      where: { id: bookId, deletedAt: null },
    });
    const reader = await this.prisma.reader.findUnique({
      where: { IDCardNumber: readerId, deletedAt: null },
    });
    if (!book) {
      throw new NotFoundException('Book not found!');
    }
    if (book.isBorrowed) {
      throw new ConflictException('Book already borrowed');
    }
    if (!reader) {
      throw new NotFoundException('Reader not found!');
    }
    await this.prisma.book.update({
      where: { id: bookId },
      data: { isBorrowed: true },
    });
    return await this.prisma.borrow.create({
      data: { bookId: bookId, readerId: readerId },
      include: { reader: true, book: true },
    });
  }
  async returnBook(bookId: number) {
    const book = await this.prisma.book.findUnique({ where: { id: bookId } });
    if (!book) {
      throw new NotFoundException('Book not found!');
    }
    const borrow = await this.prisma.borrow.findFirst({
      where: { bookId: bookId, returnDate: null },
    });
    if (!borrow) {
      throw new ConflictException('Book not borrowed!');
    }

    await this.prisma.book.update({
      where: { id: book.id },
      data: { isBorrowed: false },
    });
    return await this.prisma.borrow.update({
      where: { id: borrow?.id },
      data: { returnDate: new Date() },
    });
  }
}
