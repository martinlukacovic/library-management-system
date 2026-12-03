import { createBrowserRouter, Navigate } from "react-router";
import BookListPage from "./pages/BookListPage";
import ReaderListPage from "./pages/ReaderListPage";
import NotFoundPage from "./pages/NotFoundPage";
import App from "./App";
import BorrowList from "./pages/BorrowList";
export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <Navigate to="/bookList" replace /> },
      { path: "/bookList", element: <BookListPage /> },
      { path: "/readerList", element: <ReaderListPage /> },
      { path: "/borrowList", element: <BorrowList /> },
      { path: "*", element: <NotFoundPage /> },
    ],
  },
]);
