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
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';

@ApiTags('books')
@Controller('books')
export class BookController {
  constructor(private readonly bookService: BookService) {}
  @Get()
  @ApiOperation({ summary: 'Get all books' })
  @ApiResponse({ status: 200, description: 'List of books' })
  getBooks() {
    return this.bookService.getBooks();
  }
  @Get(':id')
  @ApiOperation({ summary: 'Get a book by ID' })
  @ApiResponse({ status: 200, description: 'The requested book' })
  @ApiResponse({ status: 404, description: 'Book not found' })
  getBook(@Param('id', ParseIntPipe) bookId: number) {
    return this.bookService.getBook(bookId);
  }
  @Post()
  @ApiOperation({ summary: 'Create a new book' })
  @ApiResponse({ status: 201, description: 'The created book' })
  createBook(@Body() data: CreateBookDTO) {
    return this.bookService.createBook(data);
  }
  @Patch(':id')
  @ApiOperation({ summary: 'Update a book' })
  @ApiResponse({ status: 200, description: 'The updated book' })
  @ApiResponse({ status: 404, description: 'Book not found' })
  updateBook(@Param('id') bookId: number, @Body() data: UpdateBookDTO) {
    return this.bookService.updateBook(bookId, data);
  }
  @Delete(':id')
  @ApiOperation({ summary: 'Delete a book' })
  @ApiResponse({ status: 200, description: 'The deleted book' })
  @ApiResponse({ status: 404, description: 'Book not found' })
  deleteBook(@Param('id') bookId: number) {
    return this.bookService.deleteBook(bookId);
  }
  @Get(':id/borrower')
  @ApiOperation({ summary: 'Get the borrower of a book' })
  @ApiResponse({ status: 200, description: 'The borrower of the book' })
  @ApiResponse({ status: 404, description: 'Book not found' })
  getBorrower(@Param('id') bookId: number) {
    return this.bookService.getBorrower(bookId);
  }
}
