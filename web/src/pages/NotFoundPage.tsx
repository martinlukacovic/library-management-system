import { Box, Button, Stack, Typography } from "@mui/material";
import MenuBookOutlinedIcon from "@mui/icons-material/MenuBookOutlined";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { Link, useLocation } from "react-router";
function NotFoundPage() {
  const location = useLocation();
  return (
    <Box
      sx={{
        minHeight: "70vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        px: 3,
      }}
    >
      <Stack
        spacing={3}
        sx={{ alignItems: "center", textAlign: "center", maxWidth: 480 }}
      >
        <Box
          sx={{
            width: 96,
            height: 96,
            borderRadius: 3,
            bgcolor: "primary.light",
            color: "primary.main",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <MenuBookOutlinedIcon sx={{ fontSize: 48 }} />
        </Box>

        <Box>
          <Typography
            variant="h1"
            sx={{
              fontWeight: 700,
              fontSize: { xs: 72, sm: 96 },
              color: "primary.main",
              lineHeight: 1,
            }}
          >
            404
          </Typography>
          <Typography variant="h5" sx={{ mt: 1 }}>
            Stránka sa nenašla!
          </Typography>
        </Box>

        <Typography variant="body1" color="text.secondary">
          Stránku{" "}
          <Box
            component="code"
            sx={{
              px: 0.75,
              py: 0.25,
              borderRadius: 1,
              bgcolor: "background.default",
              border: 1,
              borderColor: "divider",
              fontSize: 14,
            }}
          >
            {location.pathname}
          </Box>{" "}
          sme nenašli. Možno bola požičaná a ešte sa nevrátila.
        </Typography>

        <Stack direction="row" spacing={2}>
          <Button
            component={Link}
            to="/bookList"
            variant="contained"
            startIcon={<ArrowBackIcon />}
          >
            Späť na zoznam kníh
          </Button>
          <Button component={Link} to="/readerList" variant="outlined">
            Zoznam čitateľov
          </Button>
        </Stack>
      </Stack>
    </Box>
  );
}

export default NotFoundPage;
