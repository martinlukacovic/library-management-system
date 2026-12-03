import {
  Box,
  Chip,
  Divider,
  IconButton,
  InputAdornment,
  Link,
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
  Tooltip,
  Typography,
} from "@mui/material";
import FiberManualRecordIcon from "@mui/icons-material/FiberManualRecord";
import { useQuery } from "@tanstack/react-query";
import type { Borrow } from "../api/types";
import StatCard from "./components/StatCard";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutlined";
import AssignmentIndOutlinedIcon from "@mui/icons-material/AssignmentIndOutlined";
import SearchIcon from "@mui/icons-material/Search";
import ClearIcon from "@mui/icons-material/Clear";
import { useState } from "react";
import LoadingState from "./components/LoadingState";
import ErrorState from "./components/ErrorState";
import dayjs from "dayjs";
import { getBorrows } from "../api/borrow";
import ReaderCard from "./components/ReaderCard";
import ArchiveOutlinedIcon from "@mui/icons-material/ArchiveOutlined";
import PersonOffOutlinedIcon from "@mui/icons-material/PersonOffOutlined";
function BorrowList() {
  const { data, isPending, isError, error, refetch } = useQuery<Borrow[]>({
    queryKey: ["borrows"],
    queryFn: getBorrows,
  });

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<"all" | "returned" | "unreturned">(
    "all",
  );
  const [borrowerAnchor, setBorrowerAnchor] = useState<HTMLElement | null>(
    null,
  );
  const [selectedBorrow, setSelectedBorrow] = useState<Borrow | null>(null);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  if (isPending)
    return <LoadingState text="Načítavam knihy..." minHeight={400} />;
  if (isError)
    return <ErrorState message={error.message} onRetry={() => refetch()} />;
  const filteredRecords = data.filter((record) => {
    const matchesStatus =
      status === "all" ||
      (status === "returned" && record.returnDate) ||
      (status === "unreturned" && !record.returnDate);
    const q = search.toLowerCase();
    const matchesSearch =
      record.book!.title.toLowerCase().includes(q) ||
      record.book!.author.toLowerCase().includes(q) ||
      record.reader!.firstName.toLowerCase().includes(q) ||
      record.reader!.lastName.toLowerCase().includes(q) ||
      record.reader!.dateOfBirth.toLowerCase().includes(q) ||
      record.reader!.IDCardNumber.toLowerCase().includes(q);
    return matchesStatus && matchesSearch;
  });
  const paginatedRecords = filteredRecords.slice(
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
          setSelectedBorrow(null);
        }}
        anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
        transformOrigin={{ vertical: "top", horizontal: "left" }}
      >
        {selectedBorrow && <ReaderCard borrow={selectedBorrow} />}
      </Popover>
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
            Historia pôžičiek a vrátení
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Prehľad historie požičanych a vrátených kníh
          </Typography>
        </Box>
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
          title="Vrátené Knihy"
          count={data.filter((record: Borrow) => record.returnDate).length}
          icon={<CheckCircleOutlineIcon />}
          color="success"
        />
        <StatCard
          title="Nevrátené Knihy"
          count={data.filter((record: Borrow) => !record.returnDate).length}
          icon={<AssignmentIndOutlinedIcon />}
          color="warning"
        />
      </Box>
      {/*filter */}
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
              placeholder="Hľadať knihu alebo čitateľa"
            />
          </Box>
          <Divider sx={{ my: 1.5 }} />
          <Box sx={{ display: "flex", gap: 2 }}>
            <Chip
              label="Všetko"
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
              label="Vrátené"
              icon={
                <FiberManualRecordIcon
                  sx={{
                    fontSize: "8px !important",
                    color: "inherit !important",
                  }}
                />
              }
              onClick={() => {
                setStatus("returned");
              }}
              sx={{
                color: "success.main",
                backgroundColor: "success.light",
                border:
                  status === "returned" ? "1px solid" : "1px solid transparent",
              }}
            />
            <Chip
              label="Nevrátené"
              onClick={() => {
                setStatus("unreturned");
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
                  status === "unreturned"
                    ? "1px solid"
                    : "1px solid transparent",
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
              <TableCell>ID Záznamu</TableCell>
              <TableCell>Názov Knihy</TableCell>
              <TableCell>Autor</TableCell>
              <TableCell>Stav</TableCell>
              <TableCell>Čitateľ</TableCell>
              <TableCell>Dátum Požičania</TableCell>
              <TableCell>Dátum Vrátenia</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {filteredRecords.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={6}
                  align="center"
                  sx={{ py: 4, color: "text.secondary" }}
                >
                  Žiadne knihy ani čitateľ nezodpovedajú filtru
                </TableCell>
              </TableRow>
            ) : (
              paginatedRecords.map((record: Borrow) => (
                <TableRow key={record.id}>
                  <TableCell>{record.id}</TableCell>
                  <TableCell>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                      <Typography
                        variant="body2"
                        sx={{
                          color: record.book?.deletedAt
                            ? "text.secondary"
                            : "text.primary",
                        }}
                      >
                        {record.book?.title}
                      </Typography>

                      {record.book?.deletedAt && (
                        <Tooltip
                          title={`Vyradená ${dayjs(record.book.deletedAt).format("D. M. YYYY")}`}
                        >
                          <Chip
                            size="small"
                            label="Vyradená"
                            icon={<ArchiveOutlinedIcon />}
                            sx={{
                              height: 20,
                              fontSize: 11,
                              bgcolor: "action.hover",
                              color: "text.secondary",
                              "& .MuiChip-icon": {
                                fontSize: 14,
                                color: "inherit",
                              },
                            }}
                          />
                        </Tooltip>
                      )}
                    </Box>
                  </TableCell>
                  <TableCell>{record.book!.author}</TableCell>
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
                      label={!record.returnDate ? "Nevrátená" : "Vrátená"}
                      sx={{
                        color: !record.returnDate
                          ? "warning.main"
                          : "success.main",
                        bgcolor: !record.returnDate
                          ? "warning.light"
                          : "success.light",
                        fontWeight: 500,
                      }}
                    />
                  </TableCell>
                  <TableCell>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                      <Link
                        component="button"
                        variant="body2"
                        onClick={(e) => {
                          setSelectedBorrow(record);
                          setBorrowerAnchor(e.currentTarget);
                        }}
                        sx={{
                          color: record.reader?.deletedAt
                            ? "text.secondary"
                            : "primary.main",
                        }}
                      >
                        {record.reader?.firstName} {record.reader?.lastName}
                      </Link>

                      {record.reader?.deletedAt && (
                        <Tooltip
                          title={`Vyradený ${dayjs(record.reader.deletedAt).format("D. M. YYYY")}`}
                        >
                          <Chip
                            size="small"
                            label="Vyradený"
                            icon={<PersonOffOutlinedIcon />}
                            sx={{
                              height: 20,
                              fontSize: 11,
                              bgcolor: "action.hover",
                              color: "text.secondary",
                              "& .MuiChip-icon": {
                                fontSize: 14,
                                color: "inherit",
                              },
                            }}
                          />
                        </Tooltip>
                      )}
                    </Box>
                  </TableCell>
                  <TableCell>
                    {record.borrowDate ? (
                      <Typography variant="body2">
                        {dayjs(record.borrowDate).format("DD.MM.YYYY")}
                      </Typography>
                    ) : (
                      <Typography>-</Typography>
                    )}
                  </TableCell>
                  <TableCell>
                    {record.returnDate ? (
                      <Typography variant="body2">
                        {dayjs(record.returnDate).format("DD.MM.YYYY")}
                      </Typography>
                    ) : (
                      <Typography>-</Typography>
                    )}
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
        <TablePagination
          sx={{ justifySelf: "left" }}
          component="div"
          count={filteredRecords.length}
          page={page}
          onPageChange={(_, newPage) => setPage(newPage)}
          rowsPerPage={rowsPerPage}
          onRowsPerPageChange={(e) => {
            setRowsPerPage(parseInt(e.target.value, 10));
            setPage(0);
          }}
          rowsPerPageOptions={[5, 10, 25]}
          labelRowsPerPage="Záznamov na stránku:"
          labelDisplayedRows={({ from, to, count }) =>
            `${from}–${to} z ${count}`
          }
        />
      </TableContainer>
    </Stack>
  );
}

export default BorrowList;
