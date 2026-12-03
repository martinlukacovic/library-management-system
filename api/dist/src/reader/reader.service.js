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
exports.ReaderService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service.js");
const client_1 = require("@prisma/client");
let ReaderService = class ReaderService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async getReaders() {
        return await this.prisma.reader.findMany({
            include: {
                borrows: { where: { returnDate: null }, include: { book: true } },
            },
        });
    }
    async getReader(id) {
        const reader = await this.prisma.reader.findUnique({
            where: { IDCardNumber: id },
        });
        if (!reader) {
            throw new common_1.NotFoundException('Reader not found!');
        }
        return reader;
    }
    async createReader(data) {
        const alreadyInUseReader = await this.prisma.reader.findUnique({
            where: { IDCardNumber: data.IDCardNumber },
        });
        if (alreadyInUseReader) {
            throw new common_1.ConflictException('Reader with same ID number already exists');
        }
        return await this.prisma.reader.create({ data });
    }
    async updateReader(id, data) {
        console.log('test');
        try {
            return await this.prisma.reader.update({
                where: { IDCardNumber: id },
                data: data,
            });
        }
        catch (e) {
            if (e instanceof client_1.Prisma.PrismaClientKnownRequestError &&
                e.code === 'P2025') {
                throw new common_1.NotFoundException(`Book with id ${id} not found`);
            }
            throw e;
        }
    }
    async deleteReader(id) {
        const readerForDelete = await this.prisma.reader.findUnique({
            where: { IDCardNumber: id },
            include: { borrows: true },
        });
        if (!readerForDelete) {
            throw new common_1.NotFoundException('User not found!');
        }
        if (readerForDelete.borrows.length != 0) {
            throw new common_1.ConflictException('User have borrowed books!');
        }
        return await this.prisma.reader.delete({ where: { IDCardNumber: id } });
    }
};
exports.ReaderService = ReaderService;
exports.ReaderService = ReaderService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], ReaderService);
//# sourceMappingURL=reader.service.js.map