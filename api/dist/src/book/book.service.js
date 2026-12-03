"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BookService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service.js");
const client_1 = require("@prisma/client");
let BookService = class BookService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async getBooks() {
        const books = this.prisma.book.findMany({
            include: {
                borrows: { where: { returnDate: null }, include: { reader: true } },
            },
        });
        return books;
    }
    async getBook(id) {
        const book = await this.prisma.book.findUnique({ where: { id: id } });
        if (!book) {
            throw new common_1.NotFoundException(`Book with id ${id} not found`);
        }
        return book;
    }
    async createBook(data) {
        return await this.prisma.book.create({ data });
    }
    async updateBook(id, data) {
        try {
            return await this.prisma.book.update({ where: { id }, data: data });
        }
        catch (e) {
            if (e instanceof client_1.Prisma.PrismaClientKnownRequestError &&
                e.code === 'P2025') {
                throw new common_1.NotFoundException(`Book with id ${id} not found`);
            }
            throw e;
        }
    }
    async deleteBook(id) {
        const bookForDelete = await this.prisma.book.findUnique({
            where: { id: id },
        });
        if (!bookForDelete) {
            throw new common_1.NotFoundException('Book not found!');
        }
        if (bookForDelete.isBorrowed) {
            throw new common_1.ConflictException('Book is borrowed');
        }
        return await this.prisma.book.delete({ where: { id } });
    }
    async getBorrower(bookId) {
        const book = await this.getBook(bookId);
        if (!book) {
            throw new common_1.NotFoundException('Book not found!');
        }
        if (!book.isBorrowed) {
            throw new common_1.NotFoundException('Book is not borrowed!');
        }
        const borrow = await this.prisma.borrow.findFirst({
            where: { bookId: bookId },
            include: { reader: true },
        });
        if (!borrow) {
            throw new common_1.NotFoundException('Book not borrowed!');
        }
        const borrower = borrow.reader;
        return borrower;
    }
};
exports.BookService = BookService;
exports.BookService = BookService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], BookService);
//# sourceMappingURL=book.service.js.map