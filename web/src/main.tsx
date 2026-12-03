import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "react-router";
import { router } from "./Router.tsx";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import { CssBaseline } from "@mui/material";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "sonner";
import dayjs from "dayjs";
import "dayjs/locale/sk";
import relativeTime from "dayjs/plugin/relativeTime";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
const theme = createTheme({
  palette: {
    primary: { main: "#1976d2", light: "#e3f2fd" }, // tlačidlá, aktívna navigácia, OP badge
    secondary: { main: "#9c27b0" }, // fialová karta „Noví tento mesiac"
    success: { main: "#2e7d32", light: "#edf7ed" }, // „Aktívny", vrátenie v termíne
    warning: { main: "#ed6c02", light: "#fff4e5" }, // „Pozastavený"
    error: { main: "#d32f2f", light: "#fdecea" }, // po lehote, chip „Po lehote"
    background: {
      default: "#f8f9fa", // pozadie stránky
      paper: "#ffffff", // karty, tabuľka, sidebar, drawer
    },
    text: {
      primary: "#1f1f1f",
      secondary: "#757575", // popisky, sivé texty v tabuľke
    },
    divider: "#e5e7eb",
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    h5: { fontWeight: 600 },
  },
  shape: { borderRadius: 8 },
});

dayjs.extend(relativeTime);
dayjs.locale("sk");
const queryClient = new QueryClient();
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Toaster position="top-right" richColors />
      <QueryClientProvider client={queryClient}>
        <LocalizationProvider dateAdapter={AdapterDayjs} adapterLocale="sk">
          <RouterProvider router={router} />
        </LocalizationProvider>
      </QueryClientProvider>
    </ThemeProvider>
  </StrictMode>,
);
