import {
  Box,
  Button,
  Chip,
  Divider,
  IconButton,
  InputAdornment,
  Link,
  ListItemIcon,
  Menu,
  MenuItem,
  Paper,
  Popover,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  TextField,
  Typography,
} from "@mui/material";
import FiberManualRecordIcon from "@mui/icons-material/FiberManualRecord";
import { useQuery } from "@tanstack/react-query";
import type { Book } from "../api/types";
import AddIcon from "@mui/icons-material/Add";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutlined";
import StatCard from "./components/StatCard";
import AutoStoriesOutlinedIcon from "@mui/icons-material/AutoStoriesOutlined";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutlined";
import AssignmentIndOutlinedIcon from "@mui/icons-material/AssignmentIndOutlined";
import SearchIcon from "@mui/icons-material/Search";
import ClearIcon from "@mui/icons-material/Clear";
import { useState } from "react";
import PersonAddAltOutlinedIcon from "@mui/icons-material/PersonAddAltOutlined";
import AssignmentReturnOutlined from "@mui/icons-material/AssignmentReturnOutlined";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import BookFormDrawer from "./components/BookFormDrawer";
import BorrowModal from "./components/BorrowModal";
import ReturnModal from "./components/ReturnModal";
import DeleteBookModal from "./components/DeleteBookModal";
import BorrowerCard from "./components/BorrowerCard";
import LoadingState from "./components/LoadingState";
import ErrorState from "./components/ErrorState";
import dayjs from "dayjs";
import { getBooks } from "../api/book";

function BookListPage() {
  const { data, isPending, isError, error, refetch } = useQuery<Book[]>({
    queryKey: ["books"],
    queryFn: getBooks,
  });

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<"all" | "available" | "borrowed">("all");
  const [borrowingBook, setBorrowingBook] = useState<Book | null>(null);
  const [returningBook, setReturningBook] = useState<Book | null>(null);
  const [deletingBook, setDeletingBook] = useState<Book | null>(null);
  const [editingBook, setEditingBook] = useState<Book | null>(null);
  const [borrowerAnchor, setBorrowerAnchor] = useState<HTMLElement | null>(
    null,
  );
  const [borrowerBook, setBorrowerBook] = useState<Book | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [menuAnchor, setMenuAnchor] = useState<HTMLElement | null>(null);
  const [menuBook, setMenuBook] = useState<Book | null>(null);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  if (isPending)
    return <LoadingState text="Načítavam knihy..." minHeight={400} />;
  if (isError)
    return <ErrorState message={error.message} onRetry={() => refetch()} />;
  const filteredBooks = data.filter((book) => {
    const matchesStatus =
      status === "all" ||
      (status === "available" && !book.isBorrowed) ||
      (status === "borrowed" && book.isBorrowed);
    const q = search.toLowerCase();
    const matchesSearch =
      book.title.toLowerCase().includes(q) ||
      book.author.toLowerCase().includes(q);
    return matchesStatus && matchesSearch;
  });
  const paginatedBooks = filteredBooks.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage,
  );

  return (
    <Stack spacing={3} sx={{ px: 4 }}>
      {/*popover*/}
      <Popover
        open={borrowerAnchor !== null}
        anchorEl={borrowerAnchor}
        onClose={() => {
          setBorrowerAnchor(null);
          setBorrowerBook(null);
        }}
        anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
        transformOrigin={{ vertical: "top", horizontal: "left" }}
      >
        {borrowerBook && <BorrowerCard book={borrowerBook} />}
      </Popover>
      {/*delete book modal */}
      {deletingBook && (
        <DeleteBookModal
          onClose={() => setDeletingBook(null)}
          book={menuBook!}
        />
      )}
      {/*update book form */}
      <Menu
        anchorEl={menuAnchor}
        open={menuAnchor !== null}
        onClose={() => setMenuAnchor(null)}
      >
        <MenuItem
          onClick={() => {
            setEditingBook(menuBook);
            setMenuAnchor(null);
            setFormOpen(true);
          }}
        >
          <ListItemIcon>
            <EditOutlinedIcon fontSize="small" />
          </ListItemIcon>
          Upraviť
        </MenuItem>
        <MenuItem
          onClick={() => {
            setDeletingBook(menuBook);
            setMenuAnchor(null);
          }}
          sx={{ color: "error.main" }}
        >
          <ListItemIcon>
            <DeleteOutlineIcon fontSize="small" color="error" />
          </ListItemIcon>
          Zmazať
        </MenuItem>
      </Menu>
      {/*borrow book modal */}
      {borrowingBook && (
        <BorrowModal
          book={borrowingBook}
          onClose={() => setBorrowingBook(null)}
        />
      )}

      {/*return book modal */}
      {returningBook && (
        <ReturnModal
          book={returningBook}
          onClose={() => setReturningBook(null)}
        />
      )}

      {/*create book form */}
      <BookFormDrawer
        book={editingBook}
        newBookId={data.length + 1}
        open={formOpen}
        onClose={() => setFormOpen(false)}
      />
      {/*header*/}
      <Box
        sx={{
          py: 4,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
        }}
      >
        <Box>
          <Typography variant="h5" color="text.primary">
            Zoznam Kníh
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Prehľad a správa kníh v registry
          </Typography>
        </Box>

        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => {
            setFormOpen(true);
            setEditingBook(null);
            setMenuBook(null);
          }}
        >
          Pridať novú knihu
        </Button>
      </Box>
      {/*Cards */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: "repeat(3,1fr)",
          gap: 2,
          mb: 3,
        }}
      >
        <StatCard
          title="Počet Kníh"
          count={data.length}
          icon={<AutoStoriesOutlinedIcon />}
          color="primary"
        />
        <StatCard
          title="Dostupné Kníhy"
          count={data.filter((book: Book) => !book.isBorrowed).length}
          icon={<CheckCircleOutlineIcon />}
          color="success"
        />
        <StatCard
          title=" Vypožičané Kníhy"
          count={data.filter((book: Book) => book.isBorrowed).length}
          icon={<AssignmentIndOutlinedIcon />}
          color="warning"
        />
      </Box>
      <Box>
        <Paper sx={{ p: 3 }}>
          <Box>
            <TextField
              size="small"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
              }}
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon />
                    </InputAdornment>
                  ),
                  endAdornment: search && (
                    <InputAdornment position="end">
                      <IconButton size="small" onClick={() => setSearch("")}>
                        <ClearIcon fontSize="small" />
                      </IconButton>
                    </InputAdornment>
                  ),
                },
              }}
              sx={{ minWidth: 400 }}
              placeholder="Hľadať knihu podľa názvu,autora,..."
            />
          </Box>
          <Divider sx={{ my: 1.5 }} />
          <Box sx={{ display: "flex", gap: 2 }}>
            <Chip
              label="Všetky"
              onClick={() => {
                setStatus("all");
              }}
              icon={
                <FiberManualRecordIcon
                  sx={{
                    fontSize: "8px !important",
                    color: "inherit !important",
                  }}
                />
              }
              sx={{
                color: "primary.main",
                backgroundColor: "primary.light",
                border:
                  status === "all" ? "1px solid" : "1px solid transparent",
              }}
            />
            <Chip
              label="Dostupné"
              icon={
                <FiberManualRecordIcon
                  sx={{
                    fontSize: "8px !important",
                    color: "inherit !important",
                  }}
                />
              }
              onClick={() => {
                setStatus("available");
              }}
              sx={{
                color: "success.main",
                backgroundColor: "success.light",
                border:
                  status === "available"
                    ? "1px solid"
                    : "1px solid transparent",
              }}
            />
            <Chip
              label="Vypožičané"
              onClick={() => {
                setStatus("borrowed");
              }}
              icon={
                <FiberManualRecordIcon
                  sx={{
                    fontSize: "8px !important",
                    color: "inherit !important",
                  }}
                />
              }
              sx={{
                color: "warning.main",
                backgroundColor: "warning.light",
                border:
                  status === "borrowed" ? "1px solid" : "1px solid transparent",
              }}
            />
          </Box>
        </Paper>
      </Box>
      <TableContainer component={Paper} sx={{ borderRadius: 2 }}>
        <Table>
          <TableHead
            sx={{
              backgroundColor: "background.default",
              "& .MuiTableCell-root": {
                color: "text.secondary",
                fontWeight: 600,
                fontSize: 12,
                textTransform: "uppercase",
                letterSpacing: 0.5,
              },
            }}
          >
            <TableRow>
              <TableCell>ID Knihy</TableCell>
              <TableCell>Názov</TableCell>
              <TableCell>Autor</TableCell>
              <TableCell>Stav</TableCell>
              <TableCell>Čitateľ</TableCell>
              <TableCell>Dátum Požičania</TableCell>

              <TableCell>Akcia</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {filteredBooks.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={6}
                  align="center"
                  sx={{ py: 4, color: "text.secondary" }}
                >
                  Žiadne knihy nezodpovedajú filtru
                </TableCell>
              </TableRow>
            ) : (
              paginatedBooks.map((book: Book) => (
                <TableRow key={book.id}>
                  <TableCell>{`#KN-${book.id}`}</TableCell>
                  <TableCell>{book.title}</TableCell>
                  <TableCell>{book.author}</TableCell>
                  <TableCell>
                    <Chip
                      size="small"
                      icon={
                        <FiberManualRecordIcon
                          sx={{
                            fontSize: "10px !important",
                            color: "inherit !important",
                          }}
                        />
                      }
                      label={book.isBorrowed ? "Vypožičaná" : "Dostupná"}
                      sx={{
                        color: book.isBorrowed
                          ? "warning.main"
                          : "success.main",
                        bgcolor: book.isBorrowed
                          ? "warning.light"
                          : "success.light",
                        fontWeight: 500,
                      }}
                    />
                  </TableCell>
                  <TableCell>
                    {book.borrows[0] ? (
                      <Link
                        component="button"
                        variant="body2"
                        onClick={(e) => {
                          setBorrowerBook(book);
                          setBorrowerAnchor(e.currentTarget);
                        }}
                      >
                        {book.borrows[0].reader!.firstName}{" "}
                        {book.borrows[0].reader!.lastName}
                      </Link>
                    ) : (
                      <Typography
                        variant="body2"
                        sx={{ color: "text.secondary" }}
                      >
                        -Dostupná
                      </Typography>
                    )}
                  </TableCell>
                  <TableCell>
                    {book.isBorrowed ? (
                      <Typography variant="body2">
                        {dayjs(book.borrows[0].borrowDate).format("DD.MM.YYYY")}
                      </Typography>
                    ) : (
                      <Typography>-</Typography>
                    )}
                  </TableCell>
                  <TableCell>
                    {book.isBorrowed ? (
                      <Button
                        size="small"
                        variant="outlined"
                        startIcon={<AssignmentReturnOutlined />}
                        onClick={() => {
                          setReturningBook(book);
                        }}
                        sx={{
                          color: "success.main",
                          borderColor: "success.main",
                          minWidth: 120,
                          "&:hover": {
                            bgcolor: "success.main",
                            color: "success.light",
                          },
                        }}
                      >
                        Vrátiť
                      </Button>
                    ) : (
                      <Button
                        size="small"
                        variant="outlined"
                        startIcon={<PersonAddAltOutlinedIcon />}
                        sx={{
                          minWidth: 120,
                          "&:hover": {
                            bgcolor: "primary.main",
                            color: "primary.light",
                          },
                        }}
                        onClick={() => {
                          setBorrowingBook(book);
                        }}
                      >
                        Vypožičať
                      </Button>
                    )}

                    <IconButton
                      onClick={(e) => {
                        setMenuAnchor(e.currentTarget);
                        setMenuBook(book);
                      }}
                      size="small"
                    >
                      <MoreVertIcon fontSize="small" />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
        <TablePagination
          sx={{ justifySelf: "left" }}
          component="div"
          count={filteredBooks.length}
          page={page}
          onPageChange={(_, newPage) => setPage(newPage)}
          rowsPerPage={rowsPerPage}
          onRowsPerPageChange={(e) => {
            setRowsPerPage(parseInt(e.target.value, 10));
            setPage(0);
          }}
          rowsPerPageOptions={[5, 10, 25]}
          labelRowsPerPage="Kníh na stránku:"
          labelDisplayedRows={({ from, to, count }) =>
            `${from}–${to} z ${count}`
          }
        />
      </TableContainer>
    </Stack>
  );
}

export default BookListPage;
