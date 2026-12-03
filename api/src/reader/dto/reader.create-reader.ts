import { Type } from 'class-transformer';
import { IsDate, IsNotEmpty, IsString } from 'class-validator';

export class CreateReaderDTO {
  @IsString()
  @IsNotEmpty()
  IDCardNumber!: string;
  @IsString()
  @IsNotEmpty()
  firstName!: string;
  @IsString()
  @IsNotEmpty()
  lastName!: string;
  @Type(() => Date)
  @IsDate()
  dateOfBirth!: Date;
}
