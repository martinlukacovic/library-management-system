import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsDate, IsNotEmpty, IsString } from 'class-validator';

export class CreateReaderDTO {
  @ApiProperty({
    description: 'ID card number of the reader',
    example: 'ID123456789',
  })
  @IsString()
  @IsNotEmpty()
  IDCardNumber!: string;

  @ApiProperty({
    description: 'First name of the reader',
    example: 'John',
  })
  @IsString()
  @IsNotEmpty()
  firstName!: string;
  @ApiProperty({
    description: 'Last name of the reader',
    example: 'Doe',
  })
  @IsString()
  @IsNotEmpty()
  lastName!: string;

  @ApiProperty({
    description: 'Date of birth of the reader',
    example: '1990-01-01',
  })
  @IsNotEmpty()
  @Type(() => Date)
  @IsDate()
  dateOfBirth!: Date;
}
