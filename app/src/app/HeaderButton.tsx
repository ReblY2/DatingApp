import { Button, ButtonOwnProps, SxProps, Theme } from "@mui/material";

import styles from "./landingPage.module.scss";

const headerButtonSx: ButtonOwnProps["sx"] = {
  color: "#fff",
  borderColor: "#1b2532",
  borderRadius: "15px",
  fontSize: "14px",
  padding: "0 15px",
  fontWeight: 600,
  textTransform: "none",
  //fontFamily: "var(--font-secondary)",
  "&:hover": {
    borderColor: "#344154",
  },
};

const HeaderButton: React.FC<HeaderButtonProps> = ({ children, sx }) => {
  return (
    <Button
      variant="outlined"
      className={styles.headerButton}
      sx={[headerButtonSx, ...(Array.isArray(sx) ? sx : sx ? [sx] : [])]}
    >
      {children}
    </Button>
  );
};

export default HeaderButton;

export type HeaderButtonProps = {
  children: React.ReactNode;
  sx?: SxProps<Theme>;
};
