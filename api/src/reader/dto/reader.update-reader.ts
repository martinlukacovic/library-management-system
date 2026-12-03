import { Type } from 'class-transformer';
import { IsDate, IsOptional, IsString } from 'class-validator';

export class UpdateReaderDTO {
  @IsOptional()
  @IsString()
  IDCardNumber?: string;
  @IsOptional()
  @IsString()
  firstName?: string;
  @IsOptional()
  @IsString()
  lastName?: string;
  @Type(() => Date)
  @IsDate()
  @IsOptional()
  dateOfBirth?: Date;
}
