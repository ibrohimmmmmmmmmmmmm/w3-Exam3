import React, { useState } from 'react'
import { useTranslation } from 'react-i18next';
import Accounts from '../Accounts/Accounts';
import Testimonials from '../Testimonials/Testimonials';
export default function Section5() {
  const { t } = useTranslation();
  const [active, setActive] = useState("personal");
  return (
    <>
      <div className='w-full px-4 md:px-8 lg:px-0 lg:w-[85%] mx-auto py-10 md:py-14 flex flex-col md:flex-row items-center justify-between gap-6 md:gap-10'>
        <div className='w-full md:w-[60%] text-center md:text-left'>
          <p className='text-2xl sm:text-3xl md:text-4xl lg:text-[48px] font-semibold font-sans leading-tight'>
            {t("ourt")}
          </p>
          <p className='mt-3 text-sm md:text-base text-gray-400'>
            {t("discover")}
          </p>
        </div>
        <div className='bg-[#262626] rounded-full p-1 flex items-center w-fit'>
          
          <div
            className={`rounded-full transition-all duration-300 ${
              active === "personal" ? "bg-[#CAFF33]" : "bg-transparent"
            }`}
          >
            <button
              onClick={() => setActive("personal")}
              className={`px-4 md:px-5 py-1.5 md:py-2 text-xs md:text-sm font-bold rounded-full transition-colors duration-300 ${
                active === "personal" ? "text-black" : "text-white"
              }`}
            >
              {t("for")}
            </button>
          </div>
          <div
            className={`rounded-full transition-all duration-300 ${
              active === "business" ? "bg-[#CAFF33]" : "bg-transparent"
            }`}
          >
            <button
              onClick={() => setActive("business")}
              className={`px-4 md:px-5 py-1.5 md:py-2 text-xs md:text-sm font-bold rounded-full transition-colors duration-300 ${
                active === "business" ? "text-black" : "text-white"
              }`}
            >
              {t("bussiness")}
            </button>
          </div>
        </div>
      </div>
      <Testimonials />
    </>
  )
}
