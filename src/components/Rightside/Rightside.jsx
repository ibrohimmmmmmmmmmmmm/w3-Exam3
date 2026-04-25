import React from "react";
import { ArrowDownLeft, ArrowUpRight } from "lucide-react";
import { useTranslation } from "react-i18next";

export default function BankingCard() {
  const { t } = useTranslation();
  return (
    <div className="min-h-screen bg-[#0b0f0c] flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute right-[-40px] top-[40px] opacity-20">
        <ArrowUpRight size={160} className="text-green-500" />
      </div>
      <div className="absolute right-[20px] bottom-[50px] opacity-10">
        <ArrowUpRight size={120} className="text-green-500" />
      </div>

      <div className="w-full max-w-[1000px] bg-[#0f1a12] rounded-3xl p-6 md:p-8 text-white border border-green-500/10 shadow-lg">
        
        {/* Income */}
        <div className="mb-6">
          <div className="bg-green-500/10 px-4 py-3 rounded-2xl text-green-400 flex items-center gap-3 w-fit">
            <div className="bg-green-500 text-black w-8 h-8 flex items-center justify-center rounded-full font-bold">
              +
            </div>
            <div>
              <p className="font-semibold text-lg">$5000,00</p>
              <p className="text-xs text-gray-400">{t("monthlyIncome")}</p>
            </div>
          </div>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-[#0c140f] rounded-2xl p-4 border border-green-500/10">
            <h2 className="text-lg font-semibold mb-4">
              {t("transactions")}
            </h2>
            <div className="space-y-3">
              {["Joel Kenley", "Mark Smith", "Lenen Roy"].map((name, i) => (
                <div key={i} className="flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <div className="bg-green-500/20 p-2 rounded-full">
                      <ArrowDownLeft size={16} />
                    </div>
                    <div>
                      <p className="text-sm">{t("transaction")}</p>
                      <p className="text-xs text-gray-400">{name}</p>
                    </div>
                  </div>
                  <p className="text-gray-300">-$68.00</p>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-[#0c140f] rounded-2xl p-4 border border-green-500/10">
            <h2 className="text-lg font-semibold mb-4">
              {t("exchange")}
            </h2>
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <div className="flex items-center gap-2">
                  <span>🇮🇳</span>
                  <p className="font-medium">INR</p>
                </div>
                <p className="text-xs text-gray-400">{t("rupees")}</p>
                <p className="mt-2 text-lg">5,0000</p>
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span>🇺🇸</span>
                  <p className="font-medium">USD</p>
                </div>
                <p className="text-xs text-gray-400">{t("usd")}</p>
                <p className="mt-2 text-lg">12.00</p>
              </div>
            </div>
            <button className="w-full bg-green-500 hover:bg-green-600 transition text-black font-semibold py-2 rounded-xl">
              {t("exchangeBtn")}
            </button>
          </div>
        </div>
        <div className="mt-6 flex items-center justify-between bg-[#0c140f] px-4 py-3 rounded-xl border border-green-500/10">
          <p className="text-sm text-gray-400">{t("supported")}</p>
          <div className="flex gap-3 text-green-400">
            <span>$</span>
            <span>€</span>
            <span>₿</span>
          </div>
        </div>
      </div>
    </div>
  );
}
