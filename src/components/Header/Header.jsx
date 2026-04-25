import { useState } from "react";
import { useTranslation } from "react-i18next";
import Button from "@mui/material/Button";
import Drawer from "@mui/material/Drawer";
import { Menu } from "lucide-react";
import logo from "../../assets/Logo (12).png";

export default function Header() {
  const { t, i18n } = useTranslation();
  const [open, setOpen] = useState(false);

  const changeLang = (lang) => {
    i18n.changeLanguage(lang);
    localStorage.setItem("i18nextLng", lang);
  };

  return (
    <header className="w-full flex justify-center mt-6 px-3">
      <div className="w-full max-w-6xl bg-[#1f1f1f] text-white rounded-3xl px-5 py-4 flex items-center justify-between shadow-lg">
        <img src={logo} alt="logo" className="w-28 md:w-32" />

        <nav className="hidden md:flex gap-8 text-sm font-medium">
          <p className="hover:text-[#CAFF33] cursor-pointer">{t("Home")}</p>
          <p className="hover:text-[#CAFF33] cursor-pointer">{t("Careers")}</p>
          <p className="hover:text-[#CAFF33] cursor-pointer">{t("About")}</p>
          <p className="hover:text-[#CAFF33] cursor-pointer">{t("Security")}</p>
        </nav>

        <div className="hidden md:flex items-center gap-5">
          <div className="relative">
            <select
              value={i18n.language}
              onChange={(e) => changeLang(e.target.value)}
              className="appearance-none bg-[#262626] text-white border border-[#CAFF33]/30 rounded-xl px-4 py-2 pr-10 text-sm font-medium outline-none cursor-pointer hover:border-[#CAFF33] focus:ring-2 focus:ring-[#CAFF33]/40"
            >
              <option value="en" className="bg-[#1f1f1f] text-white">
                🇺🇸 EN
              </option>
              <option value="ru" className="bg-[#1f1f1f] text-white">
                🇷🇺 RU
              </option>
            </select>
            <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#CAFF33]">
              ▼
            </div>
          </div>

          <p className="hover:text-[#CAFF33] cursor-pointer">
            {t("Sign Up")}
          </p>

          <Button
            sx={{
              bgcolor: "#CAFF33",
              color: "#1C1C1C",
              borderRadius: "999px",
              padding: "8px 20px",
              fontWeight: "bold",
            }}
          >
            {t("Login")}
          </Button>
        </div>

        <div className="md:hidden">
          <Menu size={28} onClick={() => setOpen(true)} />
        </div>
      </div>

      <Drawer anchor="right" open={open} onClose={() => setOpen(false)}>
        <div className="w-[260px] h-full bg-[#1f1f1f] text-white flex flex-col gap-6 p-6">
          <p className="hover:text-[#CAFF33] cursor-pointer">{t("Home")}</p>
          <p className="hover:text-[#CAFF33] cursor-pointer">{t("Careers")}</p>
          <p className="hover:text-[#CAFF33] cursor-pointer">{t("About")}</p>
          <p className="hover:text-[#CAFF33] cursor-pointer">{t("Security")}</p>

          <div className="relative">
            <select
              value={i18n.language}
              onChange={(e) => changeLang(e.target.value)}
              className="appearance-none bg-[#262626] text-white border border-[#CAFF33]/30 rounded-xl px-4 py-2 pr-10 text-sm font-medium outline-none cursor-pointer hover:border-[#CAFF33] focus:ring-2 focus:ring-[#CAFF33]/40"
            >
              <option value="en" className="bg-[#1f1f1f] text-white">
                🇺🇸 EN
              </option>
              <option value="ru" className="bg-[#1f1f1f] text-white">
                🇷🇺 RU
              </option>
            </select>
            <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#CAFF33]">
              ▼
            </div>
          </div>

          <p>{t("Sign Up")}</p>

          <Button
            sx={{
              bgcolor: "#CAFF33",
              color: "#1C1C1C",
              borderRadius: "999px",
              padding: "8px 20px",
              fontWeight: "bold",
            }}
          >
            {t("Login")}
          </Button>
        </div>
      </Drawer>
    </header>
  );
}
