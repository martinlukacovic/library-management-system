import { Module } from '@nestjs/common';
import { BookService } from './book.service';
import { BookController } from './book.controller';
import { ReaderService } from 'src/reader/reader.service';

@Module({
  controllers: [BookController],
  providers: [BookService, ReaderService],
})
export class BookModule {}
