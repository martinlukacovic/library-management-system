import { ReaderService } from './reader.service';
import { UpdateReaderDTO } from './dto/reader.update-reader';
import { CreateReaderDTO } from './dto/reader.create-reader';
export declare class ReaderController {
    private readonly readerService;
    constructor(readerService: ReaderService);
    getReaders(): Promise<({
        borrows: ({
            book: {
                id: number;
                title: string;
                author: string;
                isBorrowed: boolean;
            };
        } & {
            returnDate: Date | null;
            id: number;
            bookId: number;
            readerId: string;
            borrowDate: Date;
        })[];
    } & {
        IDCardNumber: string;
        firstName: string;
        lastName: string;
        dateOfBirth: Date;
    })[]>;
    createReader(data: CreateReaderDTO): Promise<{
        IDCardNumber: string;
        firstName: string;
        lastName: string;
        dateOfBirth: Date;
    }>;
    getReader(readerId: string): Promise<{
        IDCardNumber: string;
        firstName: string;
        lastName: string;
        dateOfBirth: Date;
    }>;
    updateReader(readerId: string, data: UpdateReaderDTO): Promise<{
        IDCardNumber: string;
        firstName: string;
        lastName: string;
        dateOfBirth: Date;
    }>;
    deleteReader(readerId: string): Promise<{
        IDCardNumber: string;
        firstName: string;
        lastName: string;
        dateOfBirth: Date;
    }>;
}
