# Library Management System

A full-stack app for managing a small library: books, readers and borrowings. Librarians can add books and readers, lend a book to a reader, take it back, and see who currently has a book. Borrowing history is preserved, even after a book or reader is removed.

[![Screenshot](docs/Screenshot)](https://github.com/martinlukacovic/library-management-system/blob/main/docs/Screenshot%202026-12-03%20at%2015.27.27.png)

## Tech stack
- **Backend:** NestJS, Prisma, PostgreSQL
- **Frontend:** React, MUI, TanStack Query, React Hook Form + Zod, React Router
- **Infra:** Docker Compose (multi-stage builds), Nginx serving the frontend

## Features
- **Books:** create, list, update and remove books; see who currently has a book borrowed
- **Readers:** manage readers identified by their ID card number, with duplicate detection (409)
- **Borrowing:** lend a book to a reader and return it; a book can't be borrowed twice at the same time
- **Soft delete:** removed books and readers keep their borrowing history
- **Validation:** DTO validation with `class-validator`, unknown fields stripped (whitelist), proper 400/404/409 responses
- **Typed forms:** client-side validation with Zod, server state with TanStack Query

## Getting started
```bash
git clone https://github.com/martinlukacovic/library-management-system.git
cd library-management-system
cp .env.example .env
docker compose up --build
```
- Frontend: http://localhost:<port>
- API: http://localhost:3000

## API

### Books
| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/books` | List books |
| GET | `/books/:id` | Book detail |
| GET | `/books/:id/borrower` | Reader who currently has the book |
| POST | `/books` | Create a book |
| PATCH | `/books/:id` | Update a book |
| DELETE | `/books/:id` | Remove a book (soft delete) |

### Readers
| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/readers` | List readers |
| GET | `/readers/:id` | Reader detail (by ID card number) |
| POST | `/readers` | Create a reader |
| PATCH | `/readers/:id` | Update a reader |
| DELETE | `/readers/:id` | Remove a reader (soft delete) |

### Borrows
| Method | Endpoint | Description |
| --- | --- | --- |
| POST | `/borrows` | Borrow a book (`bookId`, `readerId`) |
| PATCH | `/borrows/return` | Return a book (`bookId`) |

## Roadmap
- [ ] Unit & e2e tests
- [ ] Database transactions for borrow/return to prevent race conditions
- [ ] Authentication and roles
- [ ] Swagger / OpenAPI docs
