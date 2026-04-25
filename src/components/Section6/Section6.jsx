import React from "react";
import { useTranslation } from "react-i18next";
import { Box, Typography, Button } from "@mui/material";

export default function Section6() {
  const { t } = useTranslation();

  return (
    <Box
      sx={{
        width: "90%",
        margin: "80px auto",
        borderRadius: "20px",
        backgroundColor: "#1a1a1a",
        position: "relative",
        overflow: "hidden",
        padding: { xs: 3, sm: 4, md: 6 },

        display: "flex",
        flexDirection: { xs: "column", md: "row" },
        alignItems: { xs: "flex-start", md: "center" },
        justifyContent: "space-between",
        gap: { xs: 3, md: 0 }
      }}
    >
      <Box maxWidth="600px">
        <Typography
          sx={{
            color: "#fff",
            fontWeight: 600,
            fontSize: { xs: "20px", sm: "24px", md: "30px" },
            lineHeight: 1.4
          }}
        >
          {t("cta_title_1")}{" "}
          <Box component="span" sx={{ color: "#a3ff12" }}>
            {t("cta_title_2")}
          </Box>
        </Typography>
        <Typography
          sx={{
            color: "#aaa",
            marginTop: "16px",
            fontSize: { xs: "14px", sm: "16px" }
          }}
        >
          {t("cta_desc")}
        </Typography>
      </Box>
      <Button
        variant="contained"
        sx={{
          backgroundColor: "#a3ff12",
    color: "#000",
    borderRadius: "999px",
    padding: "10px 24px",
    textTransform: "none",
    fontWeight: 500,

    width: { xs: "100%", md: "auto" },
    minWidth: { md: "180px", lg: "200px" }, 

    "&:hover": {
      backgroundColor: "#8be000"
          }
        }}
      >
        {t("open")}
      </Button>
      <Box
        sx={{
          position: "absolute",
          top: 0,
          left: 0,
          width: { xs: "120px", sm: "160px" },
          height: { xs: "120px", sm: "160px" },
          backgroundColor: "#a3ff12",
          opacity: 0.1,
          filter: "blur(60px)"
        }}
      />
    </Box>
  );
}
