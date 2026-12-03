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
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';

@ApiTags('readers')
@Controller('readers')
export class ReaderController {
  constructor(private readonly readerService: ReaderService) {}

  @Get()
  @ApiOperation({ summary: 'Get all readers' })
  @ApiResponse({ status: 200, description: 'List of readers' })
  getReaders() {
    return this.readerService.getReaders();
  }
  @Post()
  @ApiOperation({ summary: 'Create a new reader' })
  @ApiResponse({ status: 201, description: 'The created reader' })
  createReader(@Body() data: CreateReaderDTO) {
    return this.readerService.createReader(data);
  }
  @Get(':id')
  @ApiOperation({ summary: 'Get a reader by ID' })
  @ApiResponse({ status: 200, description: 'The requested reader' })
  @ApiResponse({ status: 404, description: 'Reader not found' })
  getReader(@Param('id') readerId: string) {
    return this.readerService.getReader(readerId);
  }
  @Patch(':id')
  @ApiOperation({ summary: 'Update a reader' })
  @ApiResponse({ status: 200, description: 'The updated reader' })
  @ApiResponse({ status: 404, description: 'Reader not found' })
  updateReader(@Param('id') readerId: string, @Body() data: UpdateReaderDTO) {
    return this.readerService.updateReader(readerId, data);
  }
  @Delete(':id')
  @ApiOperation({ summary: 'Delete a reader' })
  @ApiResponse({ status: 200, description: 'The deleted reader' })
  @ApiResponse({ status: 404, description: 'Reader not found' })
  deleteReader(@Param('id') readerId: string) {
    return this.readerService.deleteReader(readerId);
  }
}
