import { BookService } from './book.service';
import { CreateBookDTO } from './dto/book.create-book';
import { UpdateBookDTO } from './dto/book.update-book';
export declare class BookController {
    private readonly bookService;
    constructor(bookService: BookService);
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
            bookId: number;
            readerId: string;
            borrowDate: Date;
            returnDate: Date | null;
        })[];
    } & {
        id: number;
        title: string;
        author: string;
        isBorrowed: boolean;
    })[]>;
    getBook(bookId: number): Promise<{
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
    updateBook(bookId: number, data: UpdateBookDTO): Promise<{
        id: number;
        title: string;
        author: string;
        isBorrowed: boolean;
    }>;
    deleteBook(bookId: number): Promise<{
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
