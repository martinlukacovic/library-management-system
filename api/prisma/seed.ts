import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const daysAgo = (days: number) => {
  const d = new Date();
  d.setDate(d.getDate() - days);
  return d;
};

const READERS = [
  {
    IDCardNumber: 'EA482910',
    firstName: 'Ján',
    lastName: 'Novák',
    dateOfBirth: '1988-05-14',
  },
  {
    IDCardNumber: 'EB719302',
    firstName: 'Lucia',
    lastName: 'Nováková',
    dateOfBirth: '1995-11-22',
  },
  {
    IDCardNumber: 'EC104928',
    firstName: 'Peter',
    lastName: 'Horváth',
    dateOfBirth: '1954-02-03',
  },
  {
    IDCardNumber: 'SK938201',
    firstName: 'Zuzana',
    lastName: 'Bieliková',
    dateOfBirth: '2001-08-30',
  },
  {
    IDCardNumber: 'EA904321',
    firstName: 'Marek',
    lastName: 'Tóth',
    dateOfBirth: '1982-07-19',
  },
  {
    IDCardNumber: 'ED551842',
    firstName: 'Katarína',
    lastName: 'Veselá',
    dateOfBirth: '1976-10-11',
  },
  {
    IDCardNumber: 'EB332098',
    firstName: 'Tomáš',
    lastName: 'Molnár',
    dateOfBirth: '2008-04-18',
  },
  {
    IDCardNumber: 'EC220415',
    firstName: 'Michaela',
    lastName: 'Kováčová',
    dateOfBirth: '1999-01-27',
  },
  {
    IDCardNumber: 'EE663017',
    firstName: 'Martin',
    lastName: 'Baláž',
    dateOfBirth: '1991-06-05',
  },
  {
    IDCardNumber: 'EA117834',
    firstName: 'Eva',
    lastName: 'Šimková',
    dateOfBirth: '1968-12-09',
  },
  {
    IDCardNumber: 'EB845620',
    firstName: 'Jakub',
    lastName: 'Kučera',
    dateOfBirth: '2003-03-15',
  },
  {
    IDCardNumber: 'ED390571',
    firstName: 'Simona',
    lastName: 'Králiková',
    dateOfBirth: '1985-09-02',
  },
  {
    IDCardNumber: 'EC778203',
    firstName: 'Lukáš',
    lastName: 'Polák',
    dateOfBirth: '1979-11-30',
  },
  {
    IDCardNumber: 'EE209946',
    firstName: 'Andrea',
    lastName: 'Hudáková',
    dateOfBirth: '1993-05-21',
  },
  // vyradený čitateľ – má len históriu
  {
    IDCardNumber: 'EA556677',
    firstName: 'Róbert',
    lastName: 'Gajdoš',
    dateOfBirth: '1960-08-08',
    deletedAt: daysAgo(10),
  },
];

const BOOKS = [
  { title: 'Kto chytá v žite', author: 'J. D. Salinger' },
  { title: '1984', author: 'George Orwell' },
  { title: 'Pán prsteňov: Spoločenstvo Prsteňa', author: 'J. R. R. Tolkien' },
  { title: 'Zločin a trest', author: 'F. M. Dostojevskij' },
  { title: 'Ako zabiť vtáčika', author: 'Harper Lee' },
  { title: 'Sapiens: Stručná história ľudstva', author: 'Yuval Noah Harari' },
  { title: 'Jozef Mak', author: 'Jozef Cíger Hronský' },
  { title: 'Tisícročná včela', author: 'Peter Jaroš' },
  { title: 'Malý princ', author: 'Antoine de Saint-Exupéry' },
  { title: 'Hobit', author: 'J. R. R. Tolkien' },
  { title: 'Majster a Margaréta', author: 'Michail Bulgakov' },
  { title: 'Saturnin', author: 'Zdeněk Jirotka' },
  { title: 'Sto rokov samoty', author: 'Gabriel García Márquez' },
  { title: 'Alchymista', author: 'Paulo Coelho' },
  // vyradená kniha – má len históriu
  {
    title: 'Atlas sveta 1998',
    author: 'Kolektív autorov',
    deletedAt: daysAgo(5),
  },
];

async function main() {
  // 1. vyčistenie (najprv tabuľka s cudzími kľúčmi)
  await prisma.borrow.deleteMany();
  await prisma.book.deleteMany();
  await prisma.reader.deleteMany();

  // 2. čitatelia
  await prisma.reader.createMany({
    data: READERS.map((r) => ({ ...r, dateOfBirth: new Date(r.dateOfBirth) })),
  });

  // 3. knihy
  const books = await prisma.book.createManyAndReturn({ data: BOOKS });
  const book = (title: string) => {
    const found = books.find((b) => b.title === title);
    if (!found) throw new Error(`Kniha "${title}" nie je v seede`);
    return found.id;
  };

  // 4. aktívne výpožičky (returnDate = null)
  const active = [
    // Ján Novák – 3 knihy naraz (chip „3 knihy“ + tooltip)
    { title: 'Kto chytá v žite', readerId: 'EA482910', borrowed: 12 },
    { title: 'Zločin a trest', readerId: 'EA482910', borrowed: 12 },
    {
      title: 'Sapiens: Stručná história ľudstva',
      readerId: 'EA482910',
      borrowed: 3,
    },
    // ďalší čitatelia po jednej knihe
    { title: '1984', readerId: 'EB719302', borrowed: 31 },
    { title: 'Hobit', readerId: 'SK938201', borrowed: 7 },
    { title: 'Majster a Margaréta', readerId: 'ED551842', borrowed: 2 },
  ];

  // 5. história (vrátené výpožičky)
  const returned = [
    {
      title: 'Pán prsteňov: Spoločenstvo Prsteňa',
      readerId: 'EC104928',
      borrowed: 60,
      returned: 40,
    },
    { title: '1984', readerId: 'EC104928', borrowed: 90, returned: 70 },
    {
      title: 'Ako zabiť vtáčika',
      readerId: 'EA904321',
      borrowed: 45,
      returned: 30,
    },
    { title: 'Malý princ', readerId: 'EB332098', borrowed: 25, returned: 20 },
    { title: 'Jozef Mak', readerId: 'EA482910', borrowed: 120, returned: 95 },
    { title: 'Saturnin', readerId: 'EC220415', borrowed: 18, returned: 9 },
    { title: 'Hobit', readerId: 'EE663017', borrowed: 50, returned: 21 },
    { title: 'Alchymista', readerId: 'EA117834', borrowed: 14, returned: 6 },
    // história vyradenej knihy a vyradeného čitateľa
    {
      title: 'Atlas sveta 1998',
      readerId: 'EB845620',
      borrowed: 200,
      returned: 180,
    },
    {
      title: 'Sto rokov samoty',
      readerId: 'EA556677',
      borrowed: 80,
      returned: 55,
    },
  ];

  await prisma.borrow.createMany({
    data: [
      ...active.map((a) => ({
        bookId: book(a.title),
        readerId: a.readerId,
        borrowDate: daysAgo(a.borrowed),
        returnDate: null,
      })),
      ...returned.map((r) => ({
        bookId: book(r.title),
        readerId: r.readerId,
        borrowDate: daysAgo(r.borrowed),
        returnDate: daysAgo(r.returned),
      })),
    ],
  });

  // 6. príznak isBorrowed podľa aktívnych výpožičiek
  await prisma.book.updateMany({
    where: { id: { in: active.map((a) => book(a.title)) } },
    data: { isBorrowed: true },
  });

  console.log(
    `Seed hotový: ${READERS.length} čitateľov, ${BOOKS.length} kníh, ` +
      `${active.length} aktívnych a ${returned.length} vrátených výpožičiek.`,
  );
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
