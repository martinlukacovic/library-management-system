import ClearIcon from "@mui/icons-material/Clear";
import CloseIcon from "@mui/icons-material/Close";
import MenuBookOutlinedIcon from "@mui/icons-material/MenuBookOutlined";
import SearchIcon from "@mui/icons-material/Search";
import {
  Box,
  Button,
  Dialog,
  Divider,
  IconButton,
  InputAdornment,
  List,
  ListItemButton,
  ListItemText,
  Paper,
  Radio,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import type { Book, Borrow, Reader } from "../../api/types";
import { getReaders } from "../../api/readers";
import HandshakeIcon from "@mui/icons-material/Handshake";
import { toast } from "sonner";
import { borrowBook } from "../../api/borrow";
type Props = {
  book: Book;
  onClose: () => void;
};
function BorrowModal({ book, onClose }: Props) {
  const [search, setSearch] = useState<string>("");
  const [selectedReader, setSelectedReader] = useState<Reader>();
  const { data } = useQuery<Reader[]>({
    queryKey: ["readers"],
    queryFn: getReaders,
  });
  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: borrowBook,
    onSuccess: (borrow: Borrow) => {
      queryClient.invalidateQueries({ queryKey: ["books"] });
      queryClient.invalidateQueries({ queryKey: ["readers"] });
      queryClient.invalidateQueries({ queryKey: ["borrows"] });
      toast.success(
        `Kniha ,,${borrow.book?.title}'' bola vypožičaná ${borrow.reader?.firstName} ${borrow.reader?.lastName}`,
      );
      onClose();
    },
    onError: (e) => {
      toast.error(e.message);
    },
  });

  function handleBorrow() {
    if (!book || !selectedReader) {
      return toast.error("Nie je zvolený čitateľ.");
    }
    mutation.mutate({
      readerId: selectedReader?.IDCardNumber,
      bookId: book.id,
    });
    onClose();
  }
  const q = search.trim().toLowerCase();
  const filteredReaders = (data ?? []).filter((r) =>
    `${r.firstName} ${r.lastName} ${r.IDCardNumber}`.toLowerCase().includes(q),
  );
  return (
    <Dialog open>
      <Paper sx={{ p: 5, minWidth: 550 }}>
        <Stack spacing={2}>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
              <Box
                sx={{
                  p: 1,
                  backgroundColor: "primary.light",
                  borderRadius: 1,
                  alignContent: "center",
                  justifyContent: "center",
                  display: "flex",
                }}
              >
                <HandshakeIcon
                  sx={{
                    color: "primary.main",
                  }}
                />
              </Box>
              <Box>
                <Typography variant="h6">Vypožičať knihu</Typography>
                <Typography
                  variant="caption"
                  sx={{ fontWeight: "bold", color: "text.secondary" }}
                >
                  Vypožičanie knihy čitateľovi
                </Typography>
              </Box>
            </Box>
            <IconButton onClick={onClose} size="small">
              <CloseIcon fontSize="small" />
            </IconButton>
          </Box>
          <Divider />
          <Box
            sx={{
              backgroundColor: "background.default",
              borderRadius: 1,
              p: 2,
              border: 1,
              borderColor: "divider",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <Box>
              <Typography
                variant="overline"
                sx={{ color: "text.secondary", fontWeight: "bold" }}
              >
                Vybraná Kniha
              </Typography>
              <Typography variant="h6">{book.title}</Typography>
              <Typography variant="inherit">{book.author}</Typography>
              <Typography variant="overline">{`#KN-${book.id}`}</Typography>
            </Box>
            <MenuBookOutlinedIcon
              fontSize="large"
              sx={{ color: "text.secondary" }}
            />
          </Box>
          <Box>
            <Typography
              variant="overline"
              sx={{ fontWeight: "bold", color: "text.secondary" }}
            >
              {" "}
              Vyhľadaj čitateľa *
            </Typography>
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
              placeholder="Hľadať čitateľa podľa mena, priezviska, ..."
            />
          </Box>
          <List
            sx={{
              maxHeight: 300,
              overflow: "auto",
              border: 1,
              borderColor: "divider",
              borderRadius: 1,
            }}
          >
            {filteredReaders.length === 0 ? (
              <ListItemText
                primary="Nenašiel sa žiadny čitateľ podľa filtra."
                sx={{
                  color: "text.secondary",
                  textAlign: "center",
                }}
              />
            ) : (
              filteredReaders?.map((reader) => (
                <ListItemButton
                  key={reader.IDCardNumber}
                  selected={
                    selectedReader?.IDCardNumber === reader.IDCardNumber
                  }
                  onClick={() => setSelectedReader(reader)}
                >
                  <Radio
                    checked={
                      selectedReader?.IDCardNumber === reader.IDCardNumber
                    }
                    size="small"
                  />
                  <ListItemText
                    primary={`${reader.firstName} ${reader.lastName}`}
                    secondary={`Č. OP: ${reader.IDCardNumber}`}
                  />
                </ListItemButton>
              ))
            )}
          </List>
          <Box sx={{ display: "flex", gap: 2, justifyContent: "right" }}>
            <Button onClick={onClose} sx={{ color: "text.secondary" }}>
              Zrušiť
            </Button>
            <Button onClick={handleBorrow} variant="contained">
              Vypožičať knihu
            </Button>
          </Box>
        </Stack>
      </Paper>
    </Dialog>
  );
}

export default BorrowModal;
