import { createTheme } from "@mui/material/styles";
export const muiTheme = (mode) =>
  createTheme({
    palette: {
      mode,
      primary: { main: mode === "dark" ? "#a8bbff" : "#2948bd" },
      background: {
        default: mode === "dark" ? "#111827" : "#f7f8fb",
        paper: mode === "dark" ? "#1d2738" : "#ffffff",
      },
    },
    typography: {
      fontFamily: "Inter, Segoe UI, Arial, sans-serif",
      h1: {
        fontSize: "clamp(2rem, 5vw, 3.8rem)",
        fontWeight: 750,
        letterSpacing: "-.045em",
        lineHeight: 1.08,
      },
      h2: {
        fontSize: "clamp(1.65rem, 3vw, 2.3rem)",
        fontWeight: 700,
        letterSpacing: "-.03em",
      },
      h3: { fontSize: "1.2rem", fontWeight: 650 },
      button: { textTransform: "none", fontWeight: 650 },
    },
    shape: { borderRadius: 16 },
    components: {
      MuiButton: {
        defaultProps: { disableElevation: true },
        styleOverrides: { root: { minHeight: 44, borderRadius: 10 } },
      },
      MuiCard: {
        defaultProps: { elevation: 0 },
        styleOverrides: {
          root: {
            border: "1px solid",
            borderColor: mode === "dark" ? "#354052" : "#e5e8ef",
          },
        },
      },
      MuiTextField: { defaultProps: { fullWidth: true, size: "small" } },
    },
  });
