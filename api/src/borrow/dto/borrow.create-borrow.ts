import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber, IsString } from 'class-validator';

export class CreateBorrowDTO {
  @ApiProperty({
    description: 'ID of the book being borrowed',
    example: 1,
  })
  @IsNumber()
  @IsNotEmpty()
  bookId!: number;
  @ApiProperty({
    description: 'ID of the reader borrowing the book',
    example: 'reader123',
  })
  @IsString()
  @IsNotEmpty()
  readerId!: string;
}
