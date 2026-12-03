import { api } from "./client";
import type { Borrow, CreateBorrowDto, ReturnBorrowDto } from "./types";

export const getBorrows = () => api<Borrow[]>("/borrows");
export const borrowBook = (borrowDTO: CreateBorrowDto) =>
  api<Borrow>("/borrows", { method: "POST", body: JSON.stringify(borrowDTO) });
export const returnBook = (returnDTO: ReturnBorrowDto) =>
  api<Borrow>("/borrows", {
    method: "PATCH",
    body: JSON.stringify(returnDTO),
  });
