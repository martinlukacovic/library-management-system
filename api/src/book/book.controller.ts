import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
} from '@nestjs/common';
import { BookService } from './book.service';
import { CreateBookDTO } from './dto/book.create-book';
import { UpdateBookDTO } from './dto/book.update-book';

@Controller('books')
export class BookController {
  constructor(private readonly bookService: BookService) {}
  @Get()
  getBooks() {
    return this.bookService.getBooks();
  }
  @Get(':id')
  getBook(@Param('id', ParseIntPipe) bookId: number) {
    return this.bookService.getBook(bookId);
  }
  @Post()
  createBook(@Body() data: CreateBookDTO) {
    return this.bookService.createBook(data);
  }
  @Patch(':id')
  updateBook(@Param('id') bookId: number, @Body() data: UpdateBookDTO) {
    return this.bookService.updateBook(bookId, data);
  }
  @Delete(':id')
  deleteBook(@Param('id') bookId: number) {
    return this.bookService.deleteBook(bookId);
  }
  @Get(':id/borrower')
  getBorrower(@Param('id') bookId: number) {
    return this.bookService.getBorrower(bookId);
  }
}
