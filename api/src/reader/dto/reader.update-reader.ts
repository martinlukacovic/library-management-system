import { PartialType } from '@nestjs/swagger';
import { CreateReaderDTO } from './reader.create-reader';

export class UpdateReaderDTO extends PartialType(CreateReaderDTO) {}
