import { ButtonOwnProps } from "@mui/material";

import HeaderButton, { HeaderButtonProps } from "./HeaderButton";

const gradientHeaderButtonSx: ButtonOwnProps["sx"] = {
  background: "linear-gradient(105deg, #ed3f9f 0%, #aa2fe4 100%)",
  boxShadow: "0 0 16px rgba(237, 63, 159, 0.35)",
};

const GradientHeaderButton: React.FC<HeaderButtonProps> = ({
  children,
  sx,
  ...props
}) => {
  return (
    <HeaderButton
      sx={[
        gradientHeaderButtonSx,
        ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
      ]}
      {...props}
    >
      {children}
    </HeaderButton>
  );
};

export default GradientHeaderButton;
