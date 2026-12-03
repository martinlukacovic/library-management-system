import { IsOptional, IsString } from 'class-validator';

export class UpdateBookDTO {
  @IsOptional()
  @IsString()
  title?: string;
  @IsOptional()
  @IsString()
  author?: string;
}
