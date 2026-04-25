import React from "react";
import { useTranslation } from "react-i18next";
import {
  Wallet,
  PiggyBank,
  Home,
  BookOpen,
  Building2,
  DollarSign,
  TrendingUp,
  CreditCard,
  Landmark,
  Briefcase
} from "lucide-react";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Pagination } from "swiper/modules";

export default function Section3() {
  const { t } = useTranslation();

  const pagination = {
    clickable: true,
    renderBullet: function (index, className) {
      return '<span class="' + className + '">' + (index + 1) + "</span>";
    },
  };

  const individualCards = [
    { icon: <Wallet />, title: t("manage") },
    { icon: <PiggyBank />, title: t("savingFuture") },
    { icon: <Home />, title: t("home") },
    { icon: <BookOpen />, title: t("education") },
    { icon: <Landmark />, title: t("investment") },
    { icon: <Briefcase />, title: t("income") }
  ];

  const businessCards = [
    { icon: <Building2 />, title: t("startup") },
    { icon: <DollarSign />, title: t("cashFlow") },
    { icon: <TrendingUp />, title: t("expansion") },
    { icon: <CreditCard />, title: t("payment") },
    { icon: <Landmark />, title: t("finance") },
    { icon: <Briefcase />, title: t("strategy") }
  ];

  return (
    <div className="w-full px-4 md:px-8 lg:px-0 lg:w-[85%] mx-auto py-10 md:py-16 text-white">

      <h2 className="text-3xl md:text-4xl font-bold text-[#CAFF33] mb-3 text-center md:text-left">
        {t("useCases")}
      </h2>

      <p className="text-gray-400 mb-8 md:mb-12 max-w-[700px] text-sm md:text-base text-center md:text-left">
        {t("desc")}
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center mb-12 md:mb-16">

        <div>
          <Swiper
            pagination={pagination}
            modules={[Pagination]}
            className="mySwiper"
          >
            {individualCards.map((item, i) => (
              <SwiperSlide key={i}>
                <div className="bg-[#1a1a1a] border border-[#CAFF33]/10 rounded-xl md:rounded-2xl p-6 text-center hover:border-[#CAFF33]/40 transition">
                  <div className="flex justify-center mb-3 text-[#CAFF33]">
                    {item.icon}
                  </div>
                  <p className="text-sm">{item.title}</p>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        <div className="text-center md:text-left">
          <h3 className="text-lg md:text-xl font-semibold mb-3">
            {t("forIndividuals")}
          </h3>

          <p className="text-gray-400 mb-5 md:mb-6 text-sm md:text-base">
            {t("indDesc")}
          </p>

          <div className="flex justify-center md:justify-start flex-wrap gap-6 md:gap-8 mb-5 md:mb-6">
            <div>
              <p className="text-xl md:text-2xl font-bold text-[#CAFF33]">78%</p>
              <p className="text-xs text-gray-400">{t("retirement")}</p>
            </div>
            <div>
              <p className="text-xl md:text-2xl font-bold text-[#CAFF33]">63%</p>
              <p className="text-xs text-gray-400">{t("debt")}</p>
            </div>
            <div>
              <p className="text-xl md:text-2xl font-bold text-[#CAFF33]">91%</p>
              <p className="text-xs text-gray-400">{t("burden")}</p>
            </div>
          </div>

          <button className="bg-[#1f1f1f] px-4 md:px-5 py-2 text-xs md:text-sm rounded-full hover:bg-[#2a2a2a] transition">
            {t("learn")}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">

        <div className="text-center md:text-left order-2 md:order-1">
          <h3 className="text-lg md:text-xl font-semibold mb-3">
            {t("forBusiness")}
          </h3>

          <p className="text-gray-400 mb-5 md:mb-6 text-sm md:text-base">
            {t("busDesc")}
          </p>

          <div className="flex justify-center md:justify-start flex-wrap gap-6 md:gap-8 mb-5 md:mb-6">
            <div>
              <p className="text-xl md:text-2xl font-bold text-[#CAFF33]">65%</p>
              <p className="text-xs text-gray-400">{t("cashFlow")}</p>
            </div>
            <div>
              <p className="text-xl md:text-2xl font-bold text-[#CAFF33]">70%</p>
              <p className="text-xs text-gray-400">{t("drive")}</p>
            </div>
            <div>
              <p className="text-xl md:text-2xl font-bold text-[#CAFF33]">45%</p>
              <p className="text-xs text-gray-400">{t("payroll")}</p>
            </div>
          </div>

          <button className="bg-[#1f1f1f] px-4 md:px-5 py-2 text-xs md:text-sm rounded-full hover:bg-[#2a2a2a] transition">
            {t("learn")}
          </button>
        </div>

        <div className="order-1 md:order-2">
          <Swiper
            pagination={pagination}
            modules={[Pagination]}
            className="mySwiper"
          >
            {businessCards.map((item, i) => (
              <SwiperSlide key={i}>
                <div className="bg-[#1a1a1a] border border-[#CAFF33]/10 rounded-xl md:rounded-2xl p-6 text-center hover:border-[#CAFF33]/40 transition">
                  <div className="flex justify-center mb-3 text-[#CAFF33]">
                    {item.icon}
                  </div>
                  <p className="text-sm">{item.title}</p>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

      </div>
    </div>
  );
}
