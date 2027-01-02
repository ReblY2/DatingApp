import { createTheme, ThemeOptions } from "@mui/material";

export const darkTheme = createTheme({
  typography: {
    fontFamily: [
      "var(--font-primary)",
      "Arial", // Fallback fonts
      "sans-serif",
    ].join(","),
    h1: {
      fontFamily: "var(--font-secondary), sans-serif",
      color: "#ffffff",
    },
    h2: {
      fontFamily: "var(--font-secondary), sans-serif",
      color: "#ffffff",
    },
    h3: {
      fontFamily: "var(--font-secondary), sans-serif",
      color: "#ffffff",
    },
    button: {
      fontFamily: "var(--font-secondary), sans-serif",
      color: "#ffffff",
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          fontFamily: "var(--font-secondary), sans-serif",
        },
      },
    },
    MuiTypography: {
      defaultProps: {
        variantMapping: {
          h1: "h1",
          h2: "h2",
          h3: "h3",
        },
      },
    },
  },
  palette: {
    mode: "dark",
    text: {
      primary: "#9299a7",
    },
    primary: {
      main: "#F170B7",
    },
    secondary: {
      main: "#24CEED",
    },
    info: {
      main: "#3C66FF",
      dark: "#2A2A37",
      light: "#6788ff",
    },
    success: {
      main: "#27CC7F",
    },
    error: {
      main: "#ff454f",
    },
  },
} as ThemeOptions);
