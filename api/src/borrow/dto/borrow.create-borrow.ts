import { IsNotEmpty, IsNumber, IsString } from 'class-validator';

export class CreateBorrowDTO {
  @IsNumber()
  @IsNotEmpty()
  bookId!: number;
  @IsString()
  @IsNotEmpty()
  readerId!: string;
}
