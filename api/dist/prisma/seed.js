"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
async function main() {
    await prisma.$connect();
    await prisma.reader.createMany({
        data: [
            {
                IDCardNumber: '123456789',
                firstName: 'Ján',
                lastName: 'Novák',
                dateOfBirth: new Date('1990-01-01'),
            },
            {
                IDCardNumber: '987654321',
                firstName: 'Peter',
                lastName: 'Svoboda',
                dateOfBirth: new Date('1985-05-15'),
            },
            {
                IDCardNumber: '555555555',
                firstName: 'Maria',
                lastName: 'Janušová',
                dateOfBirth: new Date('2000-08-20'),
            },
        ],
    });
    await prisma.book.createMany({
        data: [
            {
                title: 'Functional Programming in Scala',
                author: 'Paul Chiusano and Rúnar Bjarnason',
            },
            { title: 'How Cybersecurity really works', author: 'Sam Grubbs' },
            { title: 'Art of War', author: 'Sun Tzu' },
        ],
    });
}
main()
    .then(async () => {
    await prisma.$disconnect();
})
    .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
});
//# sourceMappingURL=seed.js.map