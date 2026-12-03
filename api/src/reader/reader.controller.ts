import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from '@nestjs/common';

import { ReaderService } from './reader.service';
import { UpdateReaderDTO } from './dto/reader.update-reader';
import { CreateReaderDTO } from './dto/reader.create-reader';

@Controller('readers')
export class ReaderController {
  constructor(private readonly readerService: ReaderService) {}

  @Get()
  getReaders() {
    return this.readerService.getReaders();
  }
  @Post()
  createReader(@Body() data: CreateReaderDTO) {
    return this.readerService.createReader(data);
  }
  @Get(':id')
  getReader(@Param('id') readerId: string) {
    return this.readerService.getReader(readerId);
  }
  @Patch(':id')
  updateReader(@Param('id') readerId: string, @Body() data: UpdateReaderDTO) {
    return this.readerService.updateReader(readerId, data);
  }
  @Delete(':id')
  deleteReader(@Param('id') readerId: string) {
    return this.readerService.deleteReader(readerId);
  }
}
