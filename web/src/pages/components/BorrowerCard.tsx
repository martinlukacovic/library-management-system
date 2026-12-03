import { Avatar, Box, Stack, Typography } from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import { getBorrower } from "../../api/book";
import { avatarProps } from "../../utils/avatar";
import dayjs from "dayjs";
import LoadingState from "./LoadingState";
import ErrorState from "./ErrorState";
import type { Book } from "../../api/types";

type Props = {
  book: Book;
};
function BorrowerCard({ book }: Props) {
  const { data, isPending, isError, error, refetch } = useQuery({
    queryKey: ["books", book.id, "borrower"],
    queryFn: () => getBorrower(book.id),
  });
  if (isPending) return <LoadingState minHeight={120} />;
  if (isError)
    return <ErrorState message={error.message} onRetry={() => refetch()} />;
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
        <Avatar {...avatarProps(data!.firstName, data!.lastName)} />
        <Stack>
          <Typography
            variant="body1"
            sx={{ fontWeight: "bold" }}
          >{`${data?.firstName} ${data?.lastName}`}</Typography>
          <Typography variant="body2">{`Č.OP: ${data?.IDCardNumber}`}</Typography>
          <Typography variant="body2">{`${dayjs(data?.dateOfBirth).format("DD.MM.YYYY")}`}</Typography>
        </Stack>
      </Box>
      <Box sx={{ display: "flex" }}>
        <Typography variant="body1">Dátum vypožičania:</Typography>

        <Typography
          sx={{ fontWeight: "bold" }}
        >{`${dayjs(book.borrows[0].borrowDate).format("DD.MM.YYYY")}`}</Typography>
      </Box>
    </Stack>
  );
}

export default BorrowerCard;
