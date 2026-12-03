import { Body, Controller, Get, Patch, Post } from '@nestjs/common';
import { BorrowService } from './borrow.service';
import { CreateBorrowDTO } from './dto/borrow.create-borrow';

@Controller('borrows')
export class BorrowController {
  constructor(private readonly borrowService: BorrowService) {}

  @Get()
  getBorrows() {
    return this.borrowService.getBorrows();
  }
  @Post()
  borrowBook(@Body() data: CreateBorrowDTO) {
    return this.borrowService.borrowBook(data);
  }
  @Patch()
  returnBook(@Body() data: { bookId: number }) {
    const { bookId } = data;
    return this.borrowService.returnBook(bookId);
  }
}
