"use client";

import { alpha, Box } from "@mui/material";
import classNames from "classnames";

import styles from "./landingPage.module.scss";

const AnnouncementBadge: React.FC<AnnouncementBadgeProps> = ({ className }) => (
  <Box
    className={classNames(styles.announcementBadge, className)}
    sx={(theme) => ({
      border: "1px solid " + theme.palette.primary.main,
      color: theme.palette.primary.main,
      bgcolor: alpha(theme.palette.primary.main, 0.1),
    })}
  >
    <Box
      component={"span"}
      className={styles.announcementBadgeDecoration}
      sx={(theme) => ({ bgcolor: theme.palette.primary.main })}
    ></Box>
    <Box component={"span"} className={styles.text}>
      Нетворкінг простір КПІ ім. Ігоря Сікорського
    </Box>
  </Box>
);

export default AnnouncementBadge;
type AnnouncementBadgeProps = {
  className?: string;
};
