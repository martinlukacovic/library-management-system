import { PrismaService } from "../prisma/prisma.service.js";
import { CreateBookDTO } from './dto/book.create-book';
import { UpdateBookDTO } from './dto/book.update-book';
export declare class BookService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    getBooks(): Promise<({
        borrows: ({
            reader: {
                IDCardNumber: string;
                firstName: string;
                lastName: string;
                dateOfBirth: Date;
            };
        } & {
            id: number;
            returnDate: Date | null;
            bookId: number;
            readerId: string;
            borrowDate: Date;
        })[];
    } & {
        id: number;
        title: string;
        author: string;
        isBorrowed: boolean;
    })[]>;
    getBook(id: number): Promise<{
        id: number;
        title: string;
        author: string;
        isBorrowed: boolean;
    }>;
    createBook(data: CreateBookDTO): Promise<{
        id: number;
        title: string;
        author: string;
        isBorrowed: boolean;
    }>;
    updateBook(id: number, data: UpdateBookDTO): Promise<{
        id: number;
        title: string;
        author: string;
        isBorrowed: boolean;
    }>;
    deleteBook(id: number): Promise<{
        id: number;
        title: string;
        author: string;
        isBorrowed: boolean;
    }>;
    getBorrower(bookId: number): Promise<{
        IDCardNumber: string;
        firstName: string;
        lastName: string;
        dateOfBirth: Date;
    }>;
}
