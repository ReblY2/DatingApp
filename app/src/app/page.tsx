import { cacheLife } from "next/cache";
import { Box, Typography } from "@mui/material";
import ShieldOutlined from "@mui/icons-material/ShieldOutlined";
import PlayArrow from "@mui/icons-material/PlayArrow";
import Divider from "@mui/material/Divider";
import classNames from "classnames";

import HeaderButton from "./HeaderButton";
import GradientHeaderButton from "./GradientHeaderButton";
import styles from "./landingPage.module.scss";
import AnnouncementBadge from "./AnnouncementBadge";
import Radar from "./Radar";
import StartpageEventCard from "./StartpageEventCard";

const getStatistics = async () => {
  "use cache";

  cacheLife({ stale: 300, revalidate: 3600, expire: 86400 });

  // ... server data fetching

  return [
    { value: "3120+", label: "Студентів щодня", style: "students" }, // server value
    { value: "100+", label: "Метчів на добу", style: "matches" }, // server value
    { value: "100%", label: "Верифікація КПІ", style: "verified" }, // static value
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
      <Box component={"main"} className={styles.main}>
        <AnnouncementBadge className={styles.announcementBadgeMargins} />
        <Box component={"section"} className={styles.info}>
          <Typography variant="h1" className={styles.title}>
            Твоє нове коло знайомств у
            <span className={styles.titleAccent}>КПІ</span>
          </Typography>
          <Box component="p" className={styles.description}>
            Знаходь кохання, друзів на каву, однодумців у бібліотеку чи команду
            для стартапу. Все безпечно, тільки для перевірених студентів та
            випускників.
          </Box>
        </Box>
        <Box className={styles.ctaButtons}>
          <GradientHeaderButton
            className={styles.ctaButton}
            endIcon={<PlayArrow sx={{ width: "25px", height: "25px" }} />}
          >
            Створити профіль
          </GradientHeaderButton>
          <HeaderButton
            startIcon={
              <ShieldOutlined
                color={"primary"}
                sx={{ width: "25px", height: "25px" }}
              />
            }
            className={classNames(styles.ctaButton, styles.loginBtn)}
          >
            Вхід за поштою КПІ
          </HeaderButton>
        </Box>
        <Divider sx={{ margin: "20px 0" }} />
        <Box
          component="section"
          className={styles.statistics}
          aria-label="Статистика платформи"
        >
          {statistics.map((statistic) => (
            <Box
              key={statistic.style}
              className={classNames(styles.statistic, styles[statistic.style])}
            >
              <Box component="p" className={styles.statisticValue}>
                {statistic.value}
              </Box>
              <Box component="p" className={styles.statisticLabel}>
                {statistic.label}
              </Box>
            </Box>
          ))}
        </Box>
        <Box
          component="section"
          className={styles.eventsContainer}
          aria-labelledby="events-title"
        >
          <Box className={styles.eventsHeader}>
            <Box className={styles.eventsStatus} aria-hidden="true" />
            <Typography
              id="events-title"
              variant="h2"
              className={styles.eventsTitle}
            >
              Доступні події КПІ
            </Typography>
          </Box>
          <Box component="p" className={styles.eventsSubtitle}>
            Обери точку на радарі, і знайди компанію
          </Box>
          <Divider className={styles.eventsDivider} />
          <Radar />
          <StartpageEventCard color={"#24CEED"} />
        </Box>
      </Box>
    </Box>
  );
};

export default StartPage;
