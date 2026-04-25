import { BriefcaseBusiness, MonitorDown, MonitorPlay } from "lucide-react";
import React from "react";
import { useTranslation } from "react-i18next";

export default function Accounts() {
  const { t } = useTranslation();
  return (
    <div className="w-full px-4 md:px-8 lg:px-0 lg:w-[85%] mx-auto py-8 md:py-12">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        <div className="bg-[#1a1a1a]/80 backdrop-blur-md border border-[#CAFF33]/10 hover:border-[#CAFF33]/40 transition rounded-3xl p-6 md:p-8 text-center hover:scale-[1.03]">
          <div className="flex justify-center">
            <div className="bg-[#CAFF33]/10 p-4 rounded-full shadow-[0_0_20px_rgba(202,255,51,0.2)]">
              <BriefcaseBusiness size={48} className="text-[#CAFF33]" />
            </div>
          </div>
          <p className="text-lg md:text-xl font-semibold mt-6 mb-3">
            {t("checking")}
          </p>
          <p className="text-gray-400 text-sm md:text-base leading-relaxed">
            {t("enjoy")}
          </p>
        </div>
        <div className="bg-[#1a1a1a]/80 backdrop-blur-md border border-[#CAFF33]/10 hover:border-[#CAFF33]/40 transition rounded-3xl p-6 md:p-8 text-center hover:scale-[1.03]">
          <div className="flex justify-center">
            <div className="bg-[#CAFF33]/10 p-4 rounded-full shadow-[0_0_20px_rgba(202,255,51,0.2)]">
              <MonitorDown size={48} className="text-[#CAFF33]" />
            </div>
          </div>
          <p className="text-lg md:text-xl font-semibold mt-6 mb-3">
            {t("saving")}
          </p>
          <p className="text-gray-400 text-sm md:text-base leading-relaxed">
            {t("build")}
          </p>
        </div>
        <div className="bg-[#1a1a1a]/80 backdrop-blur-md border border-[#CAFF33]/10 hover:border-[#CAFF33]/40 transition rounded-3xl p-6 md:p-8 text-center hover:scale-[1.03]">
          <div className="flex justify-center">
            <div className="bg-[#CAFF33]/10 p-4 rounded-full shadow-[0_0_20px_rgba(202,255,51,0.2)]">
              <MonitorPlay size={48} className="text-[#CAFF33]" />
            </div>
          </div>
          <p className="text-lg md:text-xl font-semibold mt-6 mb-3">
            {t("loans")}
          </p>
          <p className="text-gray-400 text-sm md:text-base leading-relaxed">
            {t("build")}
          </p>
        </div>

      </div>
    </div>
  );
}