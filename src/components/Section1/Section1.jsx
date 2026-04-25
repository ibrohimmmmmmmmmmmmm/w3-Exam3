import { BadgeCheck } from "lucide-react";
import React from "react";
import { useTranslation } from "react-i18next";
import Button from "@mui/material/Button";
import Rightside from "../Rightside/Rightside";

export default function Section1() {
  const { t } = useTranslation();
  return (
    <div className="w-full px-4 md:px-8 lg:px-0 lg:w-[85%] mx-auto py-12 md:py-20 flex flex-col md:flex-row items-center justify-between gap-12 relative">
      <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-[300px] h-[300px] bg-[#CAFF33]/20 blur-[120px] rounded-full"></div>
      <div className="w-full md:w-1/2 lg:w-[55%] text-center md:text-left relative z-10">
        <div className="flex items-center justify-center md:justify-start gap-3 bg-[#1f1f1f]/80 backdrop-blur-md border border-[#CAFF33]/20 w-fit mx-auto md:mx-0 mb-6 rounded-full px-5 py-2 shadow-sm">
          <BadgeCheck className="text-[#CAFF33]" />
          <p className="text-sm text-gray-200">{t("no")}</p>
        </div>
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[52px] font-bold leading-tight">
          <span className="text-white">{t("welcome")}</span>{" "}
          <span className="bg-gradient-to-r from-[#CAFF33] to-green-400 text-transparent bg-clip-text">
            YourBank
          </span>
        </h1>
        <p className="mt-5 md:mt-6 mb-8 md:mb-10 text-gray-400 text-sm md:text-base leading-relaxed max-w-[500px] mx-auto md:mx-0">
          {t("at")}
        </p>
        <Button
          sx={{
            bgcolor: "#CAFF33",
            color: "#1C1C1C",
            borderRadius: "999px",
            padding: "12px 28px",
            fontWeight: "bold",
            fontSize: "14px",
            boxShadow: "0px 0px 20px rgba(202,255,51,0.3)",
            transition: "0.3s",
            "&:hover": {
              bgcolor: "#b7e62e",
              transform: "scale(1.05)",
              boxShadow: "0px 0px 30px rgba(202,255,51,0.6)",
            },
          }}
        >
          {t("open")}
        </Button>
      </div>
      <div className="w-full md:w-1/2 lg:w-[45%] relative z-10">
        <Rightside />
      </div>
    </div>
  );
}
