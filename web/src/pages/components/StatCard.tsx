import { Box, Paper, Typography } from "@mui/material";
type Props = {
  title: string;
  count: number;
  icon: React.ReactNode;
  color: "primary" | "success" | "warning";
};
function StatCard({ title, count, icon, color }: Props) {
  return (
    <Paper
      sx={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        p: 2.5,
      }}
    >
      <Box>
        <Typography
          variant="overline"
          sx={{ fontWeight: "bold", color: "text.secondary" }}
        >
          {title}
        </Typography>
        <Typography variant="h4">{count}</Typography>
      </Box>

      <Box
        sx={{
          display: "flex",
          width: 48,
          height: 48,
          alignItems: "center",
          justifyContent: "center",
          borderRadius: 2,
          backgroundColor: `${color}.light`,
          color: `${color}.main`,
        }}
      >
        {icon}
      </Box>
    </Paper>
  );
}

export default StatCard;
