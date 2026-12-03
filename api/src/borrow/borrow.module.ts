import { Module } from '@nestjs/common';
import { BorrowService } from './borrow.service';
import { BorrowController } from './borrow.controller';
import { ReaderService } from 'src/reader/reader.service';

@Module({
  providers: [BorrowService, ReaderService],
  controllers: [BorrowController],
})
export class BorrowModule {}
