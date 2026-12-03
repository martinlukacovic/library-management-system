import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { BookModule } from 'src/book/book.module';
import { ReaderModule } from 'src/reader/reader.module';
import { BorrowModule } from 'src/borrow/borrow.module';
import { PrismaModule } from 'src/prisma/prisma.module';

@Module({
  imports: [PrismaModule, BookModule, ReaderModule, BorrowModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
