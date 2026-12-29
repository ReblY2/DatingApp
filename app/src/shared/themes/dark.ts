import { createTheme, ThemeOptions } from "@mui/material";

export const darkTheme = createTheme({
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          fontFamily: "var(--font-secondary), sans-serif",
        },
      },
    },
    typography: {
      fontFamily: [
        "var(--font-primary)",
        "Arial", // Fallback fonts
        "sans-serif",
      ].join(","),
      h1: {
        fontFamily: "var(--font-secondary), sans-serif",
      },
      h2: {
        fontFamily: "var(--font-secondary), sans-serif",
      },
      button: {
        fontFamily: "var(--font-secondary), sans-serif",
      },
    },
    MuiTypography: {
      defaultProps: {
        variantMapping: {
          h1: "h1",
          h3: "h3",
        },
      },
    },
  },
  palette: {
    mode: "dark",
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
