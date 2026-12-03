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
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import CloseIcon from "@mui/icons-material/Close";
import { z } from "zod";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import type { Reader } from "../../api/types";
import { useEffect } from "react";
import PersonAddAltOutlinedIcon from "@mui/icons-material/PersonAddAltOutlined";
import dayjs from "dayjs";
import { createReader, updateReader } from "../../api/readers";
const readerSchema = z.object({
  IDCardNumber: z
    .string()
    .trim()
    .toUpperCase()
    .regex(/^[A-Z]{2}\d{6}$/, "Formát: 2 písmená a 6 číslic (napr. EA123456)"),
  firstName: z.string().trim().min(1, "Meno je povinné").max(100),
  lastName: z.string().trim().min(1, "Priezvisko je povinné").max(100),
  dateOfBirth: z
    .string()
    .min(1, "Dátum narodenia je povinný")
    .refine((v) => dayjs(v).isValid(), "Neplatný dátum")
    .refine((v) => !dayjs(v).isAfter(dayjs()), "Dátum nemôže byť v budúcnosti"),
});

type ReaderFormValues = z.infer<typeof readerSchema>;

type Props = {
  reader?: Reader | null;
  open: boolean;
  onClose: () => void;
};
function ReaderFormDrawer({ reader, open, onClose }: Props) {
  const queryClient = useQueryClient();
  const { control, handleSubmit, reset } = useForm<ReaderFormValues>({
    resolver: zodResolver(readerSchema),
    defaultValues: {
      IDCardNumber: "",
      firstName: "",
      lastName: "",
      dateOfBirth: "",
    },
  });
  const isEdit = reader != null;
  const mutation = useMutation({
    mutationFn: (values: ReaderFormValues) =>
      isEdit ? updateReader(reader.IDCardNumber, values) : createReader(values),
    onSuccess: (reader) => {
      queryClient.invalidateQueries({ queryKey: ["readers"] });

      toast.success(
        isEdit
          ? `Čitateľ ,,${reader.firstName} ${reader.lastName}'' bol uspešne upravený!`
          : `Čitateľ ,,${reader.firstName} ${reader.lastName}'' bol uspešne vytvorený!`,
      );
      handleClose();
    },
    onError: (e) => toast.error(e.message),
  });
  useEffect(() => {
    if (!open) return;

    if (reader) {
      reset({
        IDCardNumber: reader.IDCardNumber,
        firstName: reader.firstName,
        lastName: reader.lastName,
        dateOfBirth: reader.dateOfBirth,
      });
    } else {
      reset({
        IDCardNumber: "",
        firstName: "",
        lastName: "",
        dateOfBirth: "",
      });
    }
  }, [open, reader, reset]);
  function handleClose() {
    reset();
    onClose();
  }

  const onSubmit = (values: ReaderFormValues) => mutation.mutate(values);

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
              <PersonAddAltOutlinedIcon
                sx={{
                  color: "primary.main",
                }}
              />
            </Box>
            <Box>
              <Typography variant="h6">
                {" "}
                {reader ? "Upraviť čitateľa" : "Pridať nového čitateľa"}
              </Typography>
              <Typography
                variant="caption"
                sx={{ fontWeight: "bold", color: "text.secondary" }}
              >
                {reader
                  ? "Úprava zaevidovaneho čitateľa"
                  : "Zaevidovanie čitateľa do databázy"}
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
                Číslo Občianskeho Preukazu *
              </Typography>
              <Controller
                name="IDCardNumber"
                control={control}
                render={({ field, fieldState }) => (
                  <TextField
                    {...field}
                    label="Zadajte číslo občianskeho preukazu"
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
                Meno *
              </Typography>
              <Controller
                name="firstName"
                control={control}
                render={({ field, fieldState }) => (
                  <TextField
                    {...field}
                    label="Zadajte meno"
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
                Priezvisko *
              </Typography>
              <Controller
                name="lastName"
                control={control}
                render={({ field, fieldState }) => (
                  <TextField
                    {...field}
                    label="Zadajte priezvisko"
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
                Dátum narodenia *
              </Typography>
              <Controller
                name="dateOfBirth"
                control={control}
                render={({ field, fieldState }) => (
                  <DatePicker
                    value={field.value ? dayjs(field.value) : null}
                    onChange={(value) =>
                      field.onChange(
                        value?.isValid() ? value.format("YYYY-MM-DD") : "",
                      )
                    }
                    maxDate={dayjs()}
                    format="D. M. YYYY"
                    slotProps={{
                      textField: {
                        fullWidth: true,
                        size: "small",
                        error: !!fieldState.error,
                        helperText: fieldState.error?.message,
                      },
                    }}
                  />
                )}
              />
            </Stack>
            <Box
              sx={{ display: "flex", gap: 2, justifyContent: "right", pt: 2 }}
            >
              <Button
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

export default ReaderFormDrawer;
