import { Body, Controller, Get, Patch, Post } from '@nestjs/common';
import { BorrowService } from './borrow.service';
import { CreateBorrowDTO } from './dto/borrow.create-borrow';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';

@ApiTags('borrows')
@Controller('borrows')
export class BorrowController {
  constructor(private readonly borrowService: BorrowService) {}

  @Get()
  @ApiOperation({ summary: 'Get all borrows' })
  @ApiResponse({ status: 200, description: 'List of borrows' })
  getBorrows() {
    return this.borrowService.getBorrows();
  }
  @Post()
  @ApiOperation({ summary: 'Borrow a book' })
  @ApiResponse({ status: 201, description: 'The created borrow record' })
  borrowBook(@Body() data: CreateBorrowDTO) {
    return this.borrowService.borrowBook(data);
  }
  @Patch()
  @ApiOperation({ summary: 'Return a book' })
  @ApiResponse({ status: 200, description: 'The returned book' })
  returnBook(@Body() data: { bookId: number }) {
    const { bookId } = data;
    return this.borrowService.returnBook(bookId);
  }
}
