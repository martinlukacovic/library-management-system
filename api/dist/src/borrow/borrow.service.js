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
exports.BorrowService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service.js");
const reader_service_1 = require("../reader/reader.service.js");
let BorrowService = class BorrowService {
    prisma;
    readerService;
    constructor(prisma, readerService) {
        this.prisma = prisma;
        this.readerService = readerService;
    }
    async getBorrows() {
        const borrows = await this.prisma.borrow.findMany({
            include: { book: { include: { borrows: true } }, reader: true },
        });
        return borrows;
    }
    async borrowBook(data) {
        const { bookId, readerId } = data;
        const book = await this.prisma.book.findUnique({ where: { id: bookId } });
        const reader = await this.prisma.reader.findUnique({
            where: { IDCardNumber: readerId },
        });
        if (!book) {
            throw new common_1.NotFoundException('Book not found!');
        }
        if (book.isBorrowed) {
            throw new common_1.ConflictException('Book already borrowed');
        }
        if (!reader) {
            throw new common_1.NotFoundException('Reader not found!');
        }
        await this.prisma.book.update({
            where: { id: bookId },
            data: { isBorrowed: true },
        });
        return await this.prisma.borrow.create({
            data: { bookId: bookId, readerId: readerId },
            include: { reader: true, book: true },
        });
    }
    async returnBook(bookId) {
        const book = await this.prisma.book.findUnique({ where: { id: bookId } });
        if (!book) {
            throw new common_1.NotFoundException('Book not found!');
        }
        const borrow = await this.prisma.borrow.findFirst({
            where: { bookId: bookId, returnDate: null },
        });
        if (!borrow) {
            throw new common_1.ConflictException('Book not borrowed!');
        }
        await this.prisma.book.update({
            where: { id: book.id },
            data: { isBorrowed: false },
        });
        return await this.prisma.borrow.update({
            where: { id: borrow?.id },
            data: { returnDate: new Date() },
        });
    }
};
exports.BorrowService = BorrowService;
exports.BorrowService = BorrowService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        reader_service_1.ReaderService])
], BorrowService);
//# sourceMappingURL=borrow.service.js.map