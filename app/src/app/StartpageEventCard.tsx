"use client";

import { Box, Typography } from "@mui/material";
import React from "react";

import GradientHeaderButton from "./GradientHeaderButton";
import styles from "./landingPage.module.scss";

const EventCard: React.FC<EventCardProps> = ({ color }) => (
  <Box
    component="article"
    className={styles.eventCard}
    sx={{ border: `2px solid ${color}` }}
  >
    <Typography variant="h3" className={styles.eventTitle}>
      Площа О. Теліги (поляна)
    </Typography>
    <Box className={styles.eventDetails}>
      <Box component="p" className={styles.eventDescription}>
        Прогулянки, настілки, пікніки, кава
      </Box>
      <Box
        component="span"
        className={styles.eventAttendance}
        sx={{
          color: color,
          backgroundColor: color + "2E",
        }}
      >
        14 активних
      </Box>
    </Box>
    <GradientHeaderButton
      className={styles.joinEventButton}
      sx={{
        width: "100%",
        height: "58px",
        borderRadius: "18px",
        fontSize: "17px",
        fontWeight: 800,
      }}
    >
      Приєднатися
    </GradientHeaderButton>
  </Box>
);

export default EventCard;
type EventCardProps = {
  color: string;
};
