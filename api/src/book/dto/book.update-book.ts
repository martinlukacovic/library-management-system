import { PartialType } from '@nestjs/swagger';
import { CreateBookDTO } from './book.create-book';

export class UpdateBookDTO extends PartialType(CreateBookDTO) {}
