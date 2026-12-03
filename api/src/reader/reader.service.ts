import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateReaderDTO } from './dto/reader.create-reader';
import { UpdateReaderDTO } from './dto/reader.update-reader';
import { Prisma } from '@prisma/client';

@Injectable()
export class ReaderService {
  constructor(private readonly prisma: PrismaService) {}

  async getReaders() {
    return await this.prisma.reader.findMany({
      where: { deletedAt: null },
      include: {
        borrows: { where: { returnDate: null }, include: { book: true } },
      },
    });
  }
  async getReader(id: string) {
    const reader = await this.prisma.reader.findUnique({
      where: { IDCardNumber: id, deletedAt: null },
    });
    if (!reader) {
      throw new NotFoundException('Reader not found!');
    }
    return reader;
  }
  async createReader(data: CreateReaderDTO) {
    const existing = await this.prisma.reader.findUnique({
      where: { IDCardNumber: data.IDCardNumber },
    });

    if (!existing) {
      return this.prisma.reader.create({ data });
    }

    if (existing.deletedAt === null) {
      throw new ConflictException('Čitateľ s týmto číslom OP už existuje');
    }

    return this.prisma.reader.update({
      where: { IDCardNumber: data.IDCardNumber },
      data: { ...data, deletedAt: null },
    });
  }
  async updateReader(id: string, data: UpdateReaderDTO) {
    console.log('test');
    try {
      return await this.prisma.reader.update({
        where: { IDCardNumber: id, deletedAt: null },
        data: data,
      });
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
  async deleteReader(id: string) {
    const readerForDelete = await this.prisma.reader.findUnique({
      where: { IDCardNumber: id, deletedAt: null },
      include: {
        borrows: { where: { returnDate: null } },
      },
    });

    if (!readerForDelete) {
      throw new NotFoundException('User not found!');
    }
    if (readerForDelete.borrows.length != 0) {
      throw new ConflictException('User have borrowed books!');
    }
    return await this.prisma.reader.update({
      where: { IDCardNumber: id },
      data: { deletedAt: new Date() },
    });
  }
}
