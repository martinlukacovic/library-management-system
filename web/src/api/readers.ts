import { api } from "./client";
import type { CreateReaderDto, Reader, UpdateReaderDto } from "./types";

export const getReaders = () => api<Reader[]>("/readers");
export const createReader = (reader: CreateReaderDto) =>
  api<Reader>("/readers", { method: "POST", body: JSON.stringify(reader) });
export const updateReader = (readerId: string, reader: UpdateReaderDto) =>
  api<Reader>(`/readers/${readerId}`, {
    method: "PATCH",
    body: JSON.stringify(reader),
  });
export const deleteReader = (readerId: string) =>
  api<Reader>(`/readers/${readerId}`, {
    method: "DELETE",
  });
