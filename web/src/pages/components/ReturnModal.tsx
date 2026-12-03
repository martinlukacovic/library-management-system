import {
  Box,
  Button,
  Dialog,
  Divider,
  IconButton,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import HandshakeIcon from "@mui/icons-material/Handshake";
import MenuBookOutlinedIcon from "@mui/icons-material/MenuBookOutlined";
import CloseIcon from "@mui/icons-material/Close";
import type { Book } from "../../api/types";
import PersonOutlinedIcon from "@mui/icons-material/PersonOutlined";
import CalendarMonthOutlinedIcon from "@mui/icons-material/CalendarMonthOutlined";
import dayjs from "dayjs";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { returnBook } from "../../api/borrow";
import { toast } from "sonner";
type Props = {
  book: Book;
  onClose: () => void;
};
function ReturnModal({ book, onClose }: Props) {
  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: returnBook,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["books"] });
      queryClient.invalidateQueries({ queryKey: ["readers"] });
      queryClient.invalidateQueries({ queryKey: ["borrows"] });
      toast.success(
        `Kniha ,,${book.title}'' bola vrátená ${book.borrows[0].reader?.firstName} ${book.borrows[0].reader?.lastName}`,
      );
      onClose();
    },
    onError: (e) => {
      toast.error(e.message);
    },
  });

  function handleReturn() {
    mutation.mutate({ bookId: book.id });
  }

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
                <Typography variant="h6">Vrátiť knihu</Typography>
                <Typography
                  variant="caption"
                  sx={{ fontWeight: "bold", color: "text.secondary" }}
                >
                  Vrátenie a prijatie knihy do knižnice
                </Typography>
              </Box>
            </Box>
            <IconButton onClick={onClose} size="small">
              <CloseIcon fontSize="small" />
            </IconButton>
          </Box>
          <Divider />
          <Stack
            sx={{
              backgroundColor: "background.default",
              borderRadius: 1,
              p: 3,
              border: 1,
              borderColor: "divider",
            }}
          >
            <Box
              sx={{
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
                  Kniha na Vrátenie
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
            <Divider />
            <Box sx={{ display: "flex", p: 1, alignItems: "center", gap: 2 }}>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <PersonOutlinedIcon
                  fontSize="small"
                  sx={{ color: "text.secondary" }}
                />
                <Box>
                  <Typography
                    variant="caption"
                    sx={{ fontWeight: "bold", color: "text.secondary" }}
                  >
                    Vypožical:
                  </Typography>
                  <Box sx={{ display: "flex", gap: 1 }}>
                    <Typography>
                      {`${book.borrows[0].reader?.firstName} ${book.borrows[0].reader?.lastName}`}
                    </Typography>
                    <Typography
                      variant="caption"
                      sx={{ fontWeight: "bold", color: "text.secondary" }}
                    >
                      {`OP: ${book.borrows[0].reader?.IDCardNumber}`}
                    </Typography>
                  </Box>
                </Box>
              </Box>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <CalendarMonthOutlinedIcon
                  fontSize="small"
                  sx={{ color: "text.secondary" }}
                />
                <Box>
                  <Typography
                    variant="caption"
                    sx={{ fontWeight: "bold", color: "text.secondary" }}
                  >
                    Dátum vrátenia:
                  </Typography>
                  <Box sx={{ display: "flex", gap: 1 }}>
                    <Typography>{`Teraz: ${dayjs(new Date()).format("D. M. YYYY")}`}</Typography>
                  </Box>
                </Box>
              </Box>
            </Box>
          </Stack>

          <Box sx={{ display: "flex", gap: 2, justifyContent: "right" }}>
            <Button onClick={onClose} sx={{ color: "text.secondary" }}>
              Zrušiť
            </Button>
            <Button
              variant="contained"
              onClick={() => {
                onClose();
                handleReturn();
              }}
            >
              Prijať Knihu
            </Button>
          </Box>
        </Stack>
      </Paper>
    </Dialog>
  );
}

export default ReturnModal;
