import React from "react";
import { Box, Typography, IconButton } from "@mui/material";
import { useTranslation } from "react-i18next";
import { Mail, Phone, MapPin, Globe, Share2, Send } from "lucide-react";

export default function Footer() {
  const { t } = useTranslation();

  return (
    <Box
      sx={{
        backgroundColor: "#111",
        color: "#aaa",
        mt: 10,
        pt: 6,
        pb: 3,
        px: { xs: 2, sm: 4, md: 8 }
      }}
    >
      <Box textAlign="center">
        <Typography sx={{ color: "#fff", fontWeight: 600, fontSize: "20px", textAlign:"center" }}>
          YourBank
        </Typography>

        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            gap: { xs: 2, md: 3 },
            mt: 2,
            flexWrap: "wrap"
          }}
        >
          <Typography sx={{ fontSize: "14px" }}>{t("Home")}</Typography>
          <Typography sx={{ fontSize: "14px" }}>{t("Careers")}</Typography>
          <Typography sx={{ fontSize: "14px" }}>{t("About")}</Typography>
          <Typography sx={{ fontSize: "14px" }}>{t("Security")}</Typography>
        </Box>
      </Box>

      <Box
        sx={{
          mt: 5,
          pt: 3,
          borderTop: "1px solid #222",
          display: "flex",
          justifyContent: "center",
          gap: { xs: 3, md: 5 },
          flexWrap: "wrap",
          textAlign: "center"
        }}
      >
        <Box display="flex" alignItems="center" gap={1}>
          <Mail size={16} color="#CAFF33" />
          <Typography sx={{ fontSize: "13px" }}>
            hello@skillbridge.com
          </Typography>
        </Box>

        <Box display="flex" alignItems="center" gap={1}>
          <Phone size={16} color="#CAFF33" />
          <Typography sx={{ fontSize: "13px" }}>
            +91 91813 23 2309
          </Typography>
        </Box>

        <Box display="flex" alignItems="center" gap={1}>
          <MapPin size={16} color="#CAFF33" />
          <Typography sx={{ fontSize: "13px" }}>
            Somewhere in the World
          </Typography>
        </Box>
      </Box>

      <Box
        sx={{
          mt: 5,
          pt: 3,
          borderTop: "1px solid #222",
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          alignItems: "center",
          justifyContent: "space-between",
          gap: 3
        }}
      >
        <Box display="flex" gap={1.5}>
          <IconButton sx={{ background: "#CAFF33", color: "#000" }}>
            <Globe size={16} />
          </IconButton>
          <IconButton sx={{ background: "#CAFF33", color: "#000" }}>
            <Share2 size={16} />
          </IconButton>
          <IconButton sx={{ background: "#CAFF33", color: "#000" }}>
            <Send size={16} />
          </IconButton>
        </Box>

        <Typography sx={{ fontSize: "13px", textAlign: "center" }}>
          {t("rights")}
        </Typography>

        <Box  display="flex" gap={2} >
          <Typography sx={{ fontSize: "13px"  } }>
            {t("privacy")}
          </Typography>
          <Typography sx={{ fontSize: "13px" }}>
            {t("terms")}
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}
