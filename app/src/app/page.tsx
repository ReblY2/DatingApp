import { cacheLife } from "next/cache";
import { Box } from "@mui/material";

import HeaderButton from "./HeaderButton";
import GradientHeaderButton from "./GradientHeaderButton";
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
      <Box component={"main"}>
        <Box className={styles.announcementBadge}>
          <Box
            component={"span"}
            className={styles.announcementBadgeDecoration}
          ></Box>
        </Box>
        <Box className={styles.info}></Box>
      </Box>
    </Box>
  );
};

export default StartPage;
