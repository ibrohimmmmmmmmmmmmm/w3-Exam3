import React from "react";
import { useTranslation } from "react-i18next";

export default function Section4() {
  const { t } = useTranslation();
  const features = [
    { title: t("f1"), desc: t("f1d") },
    { title: t("f2"), desc: t("f2d") },
    { title: t("f3"), desc: t("f3d") },
    { title: t("f4"), desc: t("f4d") },
  ];
  const sidebar = [t("s1"), t("s2"), t("s3")];
  const faqs = [
    { q: t("q1"), a: t("a1") },
    { q: t("q2"), a: t("a2") },
    { q: t("q3"), a: t("a3") },
    { q: t("q4"), a: t("a4") },
  ];
  return (
    <div className="w-full px-4 md:px-8 lg:w-[85%] mx-auto py-16 text-white">
      <h2 className="text-3xl md:text-4xl font-bold text-[#CAFF33] mb-2">
        {t("features")}
      </h2>
      <p className="text-gray-400 mb-10 max-w-[700px]">
        {t("featuresDesc")}
      </p>
      <div className="grid md:grid-cols-[220px_1fr] gap-6 mb-20">
        <div className="bg-[#1a1a1a] rounded-2xl p-4 flex flex-col gap-4">
          {sidebar.map((item, i) => (
            <p
              key={i}
              className={`text-sm cursor-pointer ${
                i === 0 ? "text-[#CAFF33]" : "text-gray-400"
              }`}
            >
              {item}
            </p>
          ))}
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          {features.map((item, i) => (
            <div
              key={i}
              className="bg-[#1a1a1a] p-6 rounded-2xl border border-white/5"
            >
              <div className="flex justify-between items-center mb-2">
                <p className="font-medium">{item.title}</p>
                <span className="text-[#CAFF33]">↗</span>
              </div>
              <p className="text-sm text-gray-400">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
      <h2 className="text-2xl md:text-3xl font-bold mb-2">
        {t("faq")}
      </h2>
      <p className="text-gray-400 mb-10">
        {t("faqDesc")}
      </p>
      <div className="grid md:grid-cols-2 gap-6">
        {faqs.map((item, i) => (
          <div
            key={i}
            className="bg-[#1a1a1a] p-6 rounded-2xl border border-white/5"
          >
            <p className="font-medium mb-2">{item.q}</p>
            <p className="text-sm text-gray-400">{item.a}</p>
          </div>
        ))}
      </div>

      <div className="flex justify-center mt-10">
        <button className="bg-[#1f1f1f] px-6 py-2 rounded-full text-sm hover:bg-[#2a2a2a] transition">
          {t("load")}
        </button>
      </div>

    </div>
  );
}
