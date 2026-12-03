import { Box, Chip, Tooltip, Typography } from "@mui/material";
import type { Borrow } from "../../api/types";

function booksLabel(count: number) {
  if (count === 1) return "1 kniha";
  if (count >= 2 && count <= 4) return `${count} knihy`;
  return `${count} kníh`;
}

function ActiveBorrowsCell({ borrows }: { borrows: Borrow[] }) {
  if (borrows.length === 0) {
    return (
      <Typography variant="body2" color="text.secondary">
        — Bez výpôžičiek
      </Typography>
    );
  }

  const titles = borrows.map((b) => b.book?.title ?? "").join(", ");

  return (
    <Tooltip
      arrow
      placement="top-start"
      title={
        <Box component="ul" sx={{ m: 0, pl: 2 }}>
          {borrows.map((b) => (
            <li key={b.id}>{b.book?.title}</li>
          ))}
        </Box>
      }
    >
      <Box
        sx={{ display: "flex", alignItems: "center", gap: 1, maxWidth: 260 }}
      >
        <Chip
          size="small"
          label={booksLabel(borrows.length)}
          sx={{
            bgcolor: "primary.light",
            color: "primary.main",
            fontWeight: 600,
            flexShrink: 0,
          }}
        />
        <Typography variant="body2" noWrap>
          {titles}
        </Typography>
      </Box>
    </Tooltip>
  );
}

export default ActiveBorrowsCell;
