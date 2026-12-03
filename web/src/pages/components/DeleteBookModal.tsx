import {
  Alert,
  Box,
  Button,
  Dialog,
  Divider,
  IconButton,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import DeleteOutlinedIcon from "@mui/icons-material/DeleteOutlined";
import MenuBookOutlinedIcon from "@mui/icons-material/MenuBookOutlined";
import CloseIcon from "@mui/icons-material/Close";
import type { Book } from "../../api/types";
import PersonOutlinedIcon from "@mui/icons-material/PersonOutlined";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { deleteBook } from "../../api/book";
type Props = {
  book: Book;
  onClose: () => void;
};
function DeleteBookModal({ book, onClose }: Props) {
  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: deleteBook,
    onSuccess: (deletedBook) => {
      queryClient.invalidateQueries({ queryKey: ["books"] });
      queryClient.invalidateQueries({ queryKey: ["readers"] });
      queryClient.invalidateQueries({ queryKey: ["borrows"] });
      toast.success(`Kniha ,,${deletedBook.title}'' bola vymazaná!`);
    },
    onError: (e) => {
      toast.error(e.message);
    },
  });
  const reader = book.borrows[0]?.reader;
  function handleDelete() {
    if (!book.id) return;
    console.log(book.id!);
    mutation.mutate(book.id);
    onClose();
  }

  return (
    <Dialog open onClose={onClose}>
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
                  backgroundColor: "error.light",
                  borderRadius: 1,
                  alignContent: "center",
                  justifyContent: "center",
                  display: "flex",
                }}
              >
                <DeleteOutlinedIcon
                  sx={{
                    color: "error.main",
                  }}
                />
              </Box>
              <Box>
                <Typography variant="h6">Zmazať knihu</Typography>
                <Typography
                  variant="caption"
                  sx={{ fontWeight: "bold", color: "text.secondary" }}
                >
                  Vymazanie knihy z knižnice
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
            {reader?.IDCardNumber && (
              <>
                <Divider />
                <Box
                  sx={{
                    display: "flex",
                    p: 1,
                    alignItems: "center",
                    gap: 2,
                    color: "error.main",
                  }}
                >
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 1,
                      color: "error.main",
                    }}
                  >
                    <PersonOutlinedIcon fontSize="small" />
                    <Box>
                      <Typography
                        variant="caption"
                        sx={{
                          fontWeight: "bold",
                        }}
                      >
                        Vypožical:
                      </Typography>
                      <Box sx={{ display: "flex", gap: 1 }}>
                        <Typography>
                          {`${reader?.firstName} ${reader?.lastName}`}
                        </Typography>
                        <Typography
                          variant="caption"
                          sx={{ fontWeight: "bold" }}
                        >
                          {`OP: ${reader?.IDCardNumber}`}
                        </Typography>
                      </Box>
                    </Box>
                  </Box>
                </Box>
              </>
            )}
          </Stack>
          {reader?.IDCardNumber && (
            <Alert
              severity="error"
              variant="outlined"
              sx={{ mt: 2, color: "error.main" }}
            >
              {"Knihu nie je možné zmazať, pokiaľ nebude vrátená!"}
            </Alert>
          )}
          <Box sx={{ display: "flex", gap: 2, justifyContent: "right" }}>
            <Button onClick={onClose} sx={{ color: "text.secondary" }}>
              Zrušiť
            </Button>
            <Button
              disabled={!!reader || mutation.isPending}
              variant="contained"
              onClick={() => {
                onClose();
                handleDelete();
              }}
              sx={{ color: "error.light", backgroundColor: "error.main" }}
            >
              Zmazať Knihu
            </Button>
          </Box>
        </Stack>
      </Paper>
    </Dialog>
  );
}

export default DeleteBookModal;
