import { BorrowService } from './borrow.service';
import { CreateBorrowDTO } from './dto/borrow.create-borrow';
export declare class BorrowController {
    private readonly borrowService;
    constructor(borrowService: BorrowService);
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
    returnBook(data: {
        bookId: number;
    }): Promise<{
        id: number;
        bookId: number;
        readerId: string;
        borrowDate: Date;
        returnDate: Date | null;
    }>;
}
