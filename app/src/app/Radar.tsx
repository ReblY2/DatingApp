"use client";

import { Box } from "@mui/material";

import styles from "./radar.module.scss";

const Radar = () => {
  return (
    <Box
      component="section"
      className={styles.radar}
      aria-hidden="true"
      sx={(theme) => ({ "--radar-primary": theme.palette.primary.main })}
    >
      <Box component="span" className={styles.radarMarker} />
    </Box>
  );
};

export default Radar;
