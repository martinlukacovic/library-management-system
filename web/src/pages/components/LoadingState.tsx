import { Box, CircularProgress, Typography } from "@mui/material";

function LoadingState({
  text = "Načítavam...",
  minHeight = 200,
}: {
  text?: string;
  minHeight?: number;
}) {
  return (
    <Box
      sx={{
        minHeight,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 2,
      }}
    >
      <CircularProgress size={32} />
      <Typography variant="body2" color="text.secondary">
        {text}
      </Typography>
    </Box>
  );
}

export default LoadingState;
