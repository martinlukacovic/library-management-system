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
import CloseIcon from "@mui/icons-material/Close";
import type { Reader } from "../../api/types";
import AutoStoriesOutlinedIcon from "@mui/icons-material/AutoStoriesOutlined";
import PersonOutlinedIcon from "@mui/icons-material/PersonOutlined";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import dayjs from "dayjs";
import { deleteReader } from "../../api/readers";
type Props = {
  reader: Reader;
  onClose: () => void;
};
function DeleteReaderModal({ reader, onClose }: Props) {
  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: deleteReader,
    onSuccess: (deletedReader) => {
      queryClient.invalidateQueries({ queryKey: ["readers"] });
      queryClient.invalidateQueries({ queryKey: ["borrows"] });
      toast.success(
        `Čitateľ ,,${deletedReader.firstName} ${deletedReader.lastName}'' bol vymazaný!`,
      );
    },
    onError: (e) => {
      toast.error(e.message);
    },
  });
  function handleDelete() {
    if (!reader.IDCardNumber) return;
    mutation.mutate(reader.IDCardNumber);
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
                <Typography variant="h6">Vymazať Čitateľa</Typography>
                <Typography
                  variant="caption"
                  sx={{ fontWeight: "bold", color: "text.secondary" }}
                >
                  Vymazanie čitateľa z knižnice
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
                gap: 5,
              }}
            >
              <Box>
                <Typography
                  variant="overline"
                  sx={{ color: "text.secondary", fontWeight: "bold" }}
                >
                  Čitateľ
                </Typography>
                <Typography variant="h6">{`${reader.firstName} ${reader.lastName}`}</Typography>
                <Typography variant="inherit">
                  {dayjs(reader.dateOfBirth).format("D.M.YYYY")}
                </Typography>
                <Typography variant="overline">{`${reader.IDCardNumber}`}</Typography>
              </Box>
              <PersonOutlinedIcon
                sx={{ color: "text.secondary", fontSize: 45 }}
              />
            </Box>
            {reader?.borrows?.length !== 0 && (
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
                      gap: 3,
                      color: "error.main",
                    }}
                  >
                    <AutoStoriesOutlinedIcon fontSize="small" />
                    <Box>
                      <Typography
                        variant="caption"
                        sx={{
                          fontWeight: "bold",
                        }}
                      >
                        Počet Vypožičaných Kníh:
                      </Typography>
                      <Box sx={{ display: "flex", gap: 1 }}>
                        <Typography>{reader.borrows?.length}</Typography>
                      </Box>
                    </Box>
                  </Box>
                </Box>
              </>
            )}
          </Stack>
          {reader?.borrows?.length !== 0 && (
            <Alert
              severity="error"
              variant="outlined"
              sx={{ mt: 2, color: "error.main" }}
            >
              {"Čitateľa nieje možné vymazať pokiaľ nevrátil všetky knihy!"}
            </Alert>
          )}
          <Box sx={{ display: "flex", gap: 2, justifyContent: "right" }}>
            <Button onClick={onClose} sx={{ color: "text.secondary" }}>
              Zrušiť
            </Button>
            <Button
              disabled={reader?.borrows?.length !== 0 || mutation.isPending}
              variant="contained"
              onClick={() => {
                onClose();
                handleDelete();
              }}
              sx={{ color: "error.light", backgroundColor: "error.main" }}
            >
              Vymazať Čitateľa
            </Button>
          </Box>
        </Stack>
      </Paper>
    </Dialog>
  );
}

export default DeleteReaderModal;
