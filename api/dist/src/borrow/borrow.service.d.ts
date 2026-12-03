import { PrismaService } from "../prisma/prisma.service.js";
import { CreateBorrowDTO } from './dto/borrow.create-borrow';
import { ReaderService } from "../reader/reader.service.js";
export declare class BorrowService {
    private readonly prisma;
    private readonly readerService;
    constructor(prisma: PrismaService, readerService: ReaderService);
    getBorrows(): Promise<({
        book: {
            borrows: {
                id: number;
                bookId: number;
                readerId: string;
                borrowDate: Date;
                returnDate: Date | null;
            }[];
        } & {
            id: number;
            title: string;
            author: string;
            isBorrowed: boolean;
        };
        reader: {
            IDCardNumber: string;
            firstName: string;
            lastName: string;
            dateOfBirth: Date;
        };
    } & {
        id: number;
        bookId: number;
        readerId: string;
        borrowDate: Date;
        returnDate: Date | null;
    })[]>;
    borrowBook(data: CreateBorrowDTO): Promise<{
        book: {
            id: number;
            title: string;
            author: string;
            isBorrowed: boolean;
        };
        reader: {
            IDCardNumber: string;
            firstName: string;
            lastName: string;
            dateOfBirth: Date;
        };
    } & {
        id: number;
        bookId: number;
        readerId: string;
        borrowDate: Date;
        returnDate: Date | null;
    }>;
    returnBook(bookId: number): Promise<{
        id: number;
        bookId: number;
        readerId: string;
        borrowDate: Date;
        returnDate: Date | null;
    }>;
}
