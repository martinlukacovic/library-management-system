import type { Book, CreateBookDto, Reader, UpdateBookDto } from "./types";
import { api } from "./client";

export const getBooks = () => api<Book[]>("/books");
export const getBorrower = (bookId: number) =>
  api<Reader>(`/books/${bookId}/borrower`);
export const createBook = (dto: CreateBookDto) =>
  api<Book>("/books", { method: "POST", body: JSON.stringify(dto) });
export const updateBook = (bookId: number, dto: UpdateBookDto) =>
  api<Book>(`/books/${bookId}`, { method: "PATCH", body: JSON.stringify(dto) });
export const deleteBook = (bookId: number) =>
  api<Book>(`/books/${bookId}`, { method: "DELETE" });
