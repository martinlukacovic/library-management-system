import { Avatar, Box, Stack, Typography } from "@mui/material";
import type { Borrow } from "../../api/types";
import dayjs from "dayjs";
import { avatarProps } from "../../utils/avatar";

type Props = { borrow: Borrow };

function ReaderCard({ borrow }: Props) {
  const reader = borrow.reader;
  if (!reader) return null;
  return (
    <Stack spacing={2} sx={{ p: 2, minWidth: 300 }}>
      <Box
        sx={{
          display: "flex",
          gap: 2,
          justifyContent: "left",
          alignItems: "center",
        }}
      >
        <Avatar {...avatarProps(reader.firstName, reader.lastName)} />
        <Stack>
          <Typography
            variant="body1"
            sx={{ fontWeight: "bold" }}
          >{`${reader?.firstName} ${reader?.lastName}`}</Typography>
          <Typography variant="body2">{`Č.OP: ${reader?.IDCardNumber}`}</Typography>
          <Typography variant="body2">{`${dayjs(reader?.dateOfBirth).format("DD.MM.YYYY")}`}</Typography>
        </Stack>
      </Box>
      <Box sx={{ display: "flex" }}>
        <Typography variant="body1">Dátum vypožičania:</Typography>

        <Typography
          sx={{ fontWeight: "bold" }}
        >{`${dayjs(borrow.borrowDate).format("DD.MM.YYYY")}`}</Typography>
      </Box>
    </Stack>
  );
}
export default ReaderCard;
