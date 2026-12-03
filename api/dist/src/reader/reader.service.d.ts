import { PrismaService } from "../prisma/prisma.service.js";
import { CreateReaderDTO } from './dto/reader.create-reader';
import { UpdateReaderDTO } from './dto/reader.update-reader';
export declare class ReaderService {
    private readonly prisma;
    constructor(prisma: PrismaService);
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
    getReader(id: string): Promise<{
        IDCardNumber: string;
        firstName: string;
        lastName: string;
        dateOfBirth: Date;
    }>;
    createReader(data: CreateReaderDTO): Promise<{
        IDCardNumber: string;
        firstName: string;
        lastName: string;
        dateOfBirth: Date;
    }>;
    updateReader(id: string, data: UpdateReaderDTO): Promise<{
        IDCardNumber: string;
        firstName: string;
        lastName: string;
        dateOfBirth: Date;
    }>;
    deleteReader(id: string): Promise<{
        IDCardNumber: string;
        firstName: string;
        lastName: string;
        dateOfBirth: Date;
    }>;
}
