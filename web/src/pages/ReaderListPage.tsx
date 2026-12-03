import {
  Avatar,
  Box,
  Button,
  Chip,
  Divider,
  IconButton,
  InputAdornment,
  Paper,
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
import type { Reader } from "../api/types";
import AddIcon from "@mui/icons-material/Add";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutlined";
import StatCard from "./components/StatCard";
import AutoStoriesOutlinedIcon from "@mui/icons-material/AutoStoriesOutlined";
import AssignmentIndOutlinedIcon from "@mui/icons-material/AssignmentIndOutlined";
import SearchIcon from "@mui/icons-material/Search";
import ClearIcon from "@mui/icons-material/Clear";
import { useState } from "react";
import { getReaders } from "../api/readers";
import dayjs from "dayjs";
import { avatarProps } from "../utils/avatar";
import ReaderFormDrawer from "./components/ReaderFormDrawer";
import DeleteReaderModal from "./components/DeleteReaderModal";
import ActiveBorrowsCell from "./components/ActiveBorrowsCell";
import LoadingState from "./components/LoadingState";
import ErrorState from "./components/ErrorState";

function ReaderListPage() {
  const { data, isPending, isError, error, refetch } = useQuery<Reader[]>({
    queryFn: getReaders,
    queryKey: ["readers"],
  });

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<"all" | "unborrowed" | "borrowed">(
    "all",
  );
  const [deletingReader, setDeletingReader] = useState<Reader | null>(null);
  const [editingReader, setEditingReader] = useState<Reader | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  if (isPending)
    return <LoadingState text="Načítavam čitateľov..." minHeight={400} />;
  if (isError)
    return <ErrorState message={error.message} onRetry={() => refetch()} />;
  const filteredReaders = data.filter((reader) => {
    const q = search.toLowerCase();
    const matchesStatus =
      (status === "all" && reader.borrows!.length >= 0) ||
      (status === "unborrowed" && reader.borrows!.length === 0) ||
      (status === "borrowed" && reader.borrows!.length > 0);
    const matchesSearch =
      reader.firstName.toLowerCase().includes(q) ||
      reader.lastName.toLowerCase().includes(q) ||
      reader.dateOfBirth.toLowerCase().includes(q) ||
      reader.IDCardNumber.toLowerCase().includes(q);

    return matchesSearch && matchesStatus;
  });
  const paginatedReaders = filteredReaders.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage,
  );

  return (
    <Stack spacing={3} sx={{ px: 4 }}>
      {/*delete reader modal */}
      {deletingReader && (
        <DeleteReaderModal
          onClose={() => setDeletingReader(null)}
          reader={deletingReader}
        />
      )}
      {/*create reader form */}
      <ReaderFormDrawer
        reader={editingReader}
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
            Zoznam Čitateľov
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Prehľad a správa čitateľov knižnice
          </Typography>
        </Box>

        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => {
            setFormOpen(true);
            setEditingReader(null);
          }}
        >
          Pridať nového čitateľa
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
          title="Počet Čitateľov"
          count={data.length}
          icon={<AutoStoriesOutlinedIcon />}
          color="primary"
        />
        <StatCard
          title="Počet čitateľov s vypožičanými knihami"
          count={
            data.filter((reader: Reader) => reader.borrows?.length !== 0).length
          }
          icon={<AssignmentIndOutlinedIcon />}
          color="warning"
        />
      </Box>
      {/*filter*/}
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
              placeholder="Hľadať čitateľa podľa mena,č.OP,..."
            />
          </Box>
          <Divider sx={{ my: 1.5 }} />
          <Box sx={{ display: "flex", gap: 2 }}>
            <Chip
              label="Všetci"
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
              label="Bez vypožičania"
              icon={
                <FiberManualRecordIcon
                  sx={{
                    fontSize: "8px !important",
                    color: "inherit !important",
                  }}
                />
              }
              onClick={() => {
                setStatus("unborrowed");
              }}
              sx={{
                color: "success.main",
                backgroundColor: "success.light",
                border:
                  status === "unborrowed"
                    ? "1px solid"
                    : "1px solid transparent",
              }}
            />
            <Chip
              label="S vypožičanímy knihami"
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
      {/*content table */}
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
              <TableCell>Čislo OP</TableCell>
              <TableCell>Meno a Priezvisko</TableCell>
              <TableCell>Dátum narodenia</TableCell>
              <TableCell>Aktuálne požičané knihy</TableCell>

              <TableCell>Akcia</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {filteredReaders.length === 0 ? (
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
              paginatedReaders.map((reader: Reader) => (
                <TableRow key={reader.IDCardNumber}>
                  <TableCell>{reader.IDCardNumber}</TableCell>
                  <TableCell>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                      <Avatar
                        {...avatarProps(reader.firstName, reader.lastName)}
                      />
                      <Typography>{`${reader.firstName} ${reader.lastName}`}</Typography>
                    </Box>
                  </TableCell>
                  <TableCell>
                    {dayjs(reader.dateOfBirth).format("D. M. YYYY")}
                  </TableCell>
                  <TableCell>
                    <ActiveBorrowsCell borrows={reader.borrows!} />
                  </TableCell>
                  <TableCell>
                    <IconButton
                      color="primary"
                      onClick={() => {
                        setEditingReader(reader);
                        setFormOpen(true);
                      }}
                      size="small"
                    >
                      <EditOutlinedIcon fontSize="small" />
                    </IconButton>
                    <IconButton
                      color="error"
                      onClick={() => setDeletingReader(reader)}
                      size="small"
                    >
                      <DeleteOutlineIcon fontSize="small" />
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
          count={filteredReaders.length}
          page={page}
          onPageChange={(_, newPage) => setPage(newPage)}
          rowsPerPage={rowsPerPage}
          onRowsPerPageChange={(e) => {
            setRowsPerPage(parseInt(e.target.value, 10));
            setPage(0);
          }}
          rowsPerPageOptions={[5, 10, 25]}
          labelRowsPerPage="Čitateľov na stránku:"
          labelDisplayedRows={({ from, to, count }) =>
            `${from}–${to} z ${count}`
          }
        />
      </TableContainer>
    </Stack>
  );
}

export default ReaderListPage;
