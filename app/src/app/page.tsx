import { cacheLife } from "next/cache";
import { Box, Button, SxProps, Theme } from "@mui/material";

import styles from "./landingPage.module.scss";

const getStatistics = async () => {
  "use cache";

  cacheLife({ stale: 300, revalidate: 3600, expire: 86400 });

  // ... data fetching

  return [
    { value: "3120+", label: "Студенти щодня", style: "students" },
    { value: "100+", label: "Метчів на добу", style: "matches" },
    { value: "100%", label: "Верифікація КПІ", style: "verified" },
  ] as const;
};

const headerButtonSx = {
  color: "#fff",
  borderColor: "#1b2532",
  borderRadius: "15px",
  fontSize: "14px",
  padding: "0 15px",
  fontWeight: 600,
  textTransform: "none",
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

const gradientHeaderButtonSx = {
  background: "linear-gradient(105deg, #ed3f9f 0%, #aa2fe4 100%)",
  boxShadow: "0 0 16px rgba(237, 63, 159, 0.35)",
};

const GradientHeaderButton: React.FC<HeaderButtonProps> = ({
  children,
  sx,
}) => {
  return (
    <HeaderButton
      sx={[
        gradientHeaderButtonSx,
        ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
      ]}
    >
      {children}
    </HeaderButton>
  );
};

const StartPage = async () => {
  const statistics = await getStatistics(); // from server in feature

  return (
    <Box className={styles.startpage}>
      <Box component={"header"} className={styles.header}>
        <Box className={styles.logo}>65x70</Box>
        <Box className={styles.headerActions}>
          <HeaderButton
            sx={{
              width: "116px",
              height: "52px",
            }}
          >
            Увійти
          </HeaderButton>
        </Box>
        <GradientHeaderButton
          sx={{
            width: "117px",
            height: "52px",
            boxShadow: "none",
          }}
        >
          Реєстрація
        </GradientHeaderButton>
      </Box>
    </Box>
  );
};

export default StartPage;
type HeaderButtonProps = {
  children: React.ReactNode;
  sx?: SxProps<Theme>;
};
