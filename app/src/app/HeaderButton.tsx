import { Button, ButtonOwnProps, SxProps, Theme } from "@mui/material";

import styles from "./landingPage.module.scss";
import classNames from "classnames";
import React from "react";

const headerButtonSx: ButtonOwnProps["sx"] = {
  color: "#fff",
  borderColor: "#1b2532",
  borderRadius: "15px",
  fontSize: "14px",
  padding: "0 15px",
  fontWeight: 600,
  textTransform: "none",
  minHeight: "48px",
  "&:hover": {
    borderColor: "#344154",
  },
};

const HeaderButton: React.FC<HeaderButtonProps> = ({
  children,
  endIcon,
  startIcon,
  sx,
  className,
}) => {
  return (
    <Button
      variant="outlined"
      endIcon={endIcon}
      startIcon={startIcon}
      className={classNames(styles.headerButton, className)}
      sx={[headerButtonSx, ...(Array.isArray(sx) ? sx : sx ? [sx] : [])]}
    >
      {children}
    </Button>
  );
};

export default HeaderButton;

export type HeaderButtonProps = {
  children: React.ReactNode;
  endIcon?: React.ReactNode;
  startIcon?: React.ReactNode;
  sx?: SxProps<Theme>;
  className?: string;
};
