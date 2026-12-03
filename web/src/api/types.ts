export type Book = {
  id: number;
  title: string;
  author: string;
  isBorrowed: boolean;
  deletedAt: string | null;
  borrows: Borrow[];
};

export type Reader = {
  IDCardNumber: string;
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  deletedAt: string | null;
  borrows?: Borrow[];
};

export type Borrow = {
  id: number;
  bookId: number;
  readerId: string;
  borrowDate: string;
  returnDate: string | null;
  reader?: Reader;
  book?: Book;
};
export type CreateBookDto = Pick<Book, "title" | "author">;
export type UpdateBookDto = Partial<CreateBookDto>;
export type CreateReaderDto = Pick<
  Reader,
  "IDCardNumber" | "firstName" | "lastName" | "dateOfBirth"
>;
export type UpdateReaderDto = Partial<CreateReaderDto>;
export type CreateBorrowDto = { bookId: number; readerId: string };
export type ReturnBorrowDto = { bookId: number };
