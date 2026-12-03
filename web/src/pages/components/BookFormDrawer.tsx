import {
  Box,
  Button,
  Divider,
  Drawer,
  IconButton,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import BookOutlinedIcon from "@mui/icons-material/BookOutlined";
import CloseIcon from "@mui/icons-material/Close";
import { z } from "zod";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createBook, updateBook } from "../../api/book";
import { toast } from "sonner";
import type { Book } from "../../api/types";
import { useEffect } from "react";

const bookSchema = z.object({
  title: z.string().trim().min(1, "Názov je povinný").max(255),
  author: z.string().trim().min(1, "Autor je povinný").max(255),
});

type BookFormValues = z.infer<typeof bookSchema>;
type Props = {
  book?: Book | null;
  newBookId: number;
  open: boolean;
  onClose: () => void;
};
function BookFormDrawer({ book, newBookId, open, onClose }: Props) {
  const queryClient = useQueryClient();
  const { control, handleSubmit, reset } = useForm<BookFormValues>({
    resolver: zodResolver(bookSchema),
    defaultValues: { title: "", author: "" },
  });
  const isEdit = book != null;
  const mutation = useMutation({
    mutationFn: (values: BookFormValues) =>
      isEdit ? updateBook(book.id, values) : createBook(values),
    onSuccess: (book) => {
      queryClient.invalidateQueries({ queryKey: ["books"] });

      toast.success(
        isEdit
          ? `Kniha ,,${book.title}'' bola uspešne upravená`
          : `Kniha ,,${book.title}'' bola uspešne pridaná`,
      );
      handleClose();
    },
    onError: (e) => toast.error(e.message),
  });
  useEffect(() => {
    if (!open) return;

    if (book) {
      reset({ title: book.title, author: book.author });
    } else {
      reset({ title: "", author: "" });
    }
  }, [open, book, reset]);
  function handleClose() {
    reset();
    onClose();
  }

  const onSubmit = (values: BookFormValues) => mutation.mutate(values);

  return (
    <Drawer anchor="right" open={open} onClose={handleClose} sx={{}}>
      <Stack spacing={2} sx={{ py: 2, minWidth: 450 }}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            px: 3,
            alignItems: "center",
            gap: 2,
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <Box
              sx={{ p: 1, backgroundColor: "primary.light", borderRadius: 1 }}
            >
              <BookOutlinedIcon
                sx={{
                  color: "primary.main",
                }}
              />
            </Box>
            <Box>
              <Typography variant="h6">
                {" "}
                {book ? "Upraviť knihu" : "Pridať novú knihu"}
              </Typography>
              <Typography
                variant="caption"
                sx={{ fontWeight: "bold", color: "text.secondary" }}
              >
                {book
                  ? "Úprave zaevidovanej knihy"
                  : "Zaevidovanie knihy do databázy"}
              </Typography>
            </Box>
          </Box>
          <IconButton onClick={onClose} size="small">
            <CloseIcon fontSize="small" />
          </IconButton>
        </Box>
        <Divider />
        <form onSubmit={handleSubmit(onSubmit)}>
          <Stack sx={{ p: 2 }} spacing={1}>
            <Stack>
              <Typography
                sx={{ color: "text.secondary", fontWeight: "bold" }}
                variant="overline"
              >
                ID Knihy
              </Typography>
              <TextField disabled size="small" value={`#KN-${newBookId}`} />
            </Stack>

            <Stack>
              <Typography
                sx={{ color: "text.secondary", fontWeight: "bold" }}
                variant="overline"
              >
                Názov Knihy *
              </Typography>
              <Controller
                name="title"
                control={control}
                render={({ field, fieldState }) => (
                  <TextField
                    {...field}
                    label="Zadajte názov knihy"
                    fullWidth
                    size="small"
                    error={!!fieldState.error}
                    helperText={fieldState.error?.message}
                  />
                )}
              />
            </Stack>

            <Stack>
              <Typography
                sx={{ color: "text.secondary", fontWeight: "bold" }}
                variant="overline"
              >
                Meno Autora *
              </Typography>
              <Controller
                name="author"
                control={control}
                render={({ field, fieldState }) => (
                  <TextField
                    {...field}
                    label="Zadajte názov autora"
                    fullWidth
                    size="small"
                    error={!!fieldState.error}
                    helperText={fieldState.error?.message}
                  />
                )}
              />
            </Stack>
            <Box
              sx={{ display: "flex", gap: 2, justifyContent: "right", pt: 2 }}
            >
              <Button
                variant="outlined"
                sx={{ color: "text.secondary", borderColor: "text.secondary" }}
                onClick={handleClose}
              >
                Zrušiť
              </Button>
              <Button variant="contained" type="submit">
                Uložiť
              </Button>
            </Box>
          </Stack>
        </form>
      </Stack>
    </Drawer>
  );
}

export default BookFormDrawer;
