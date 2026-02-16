'use client'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import { useState } from 'react'

export default function Home() {
  const router = useRouter()
  const [lang, setLang] = useState('en')

  const text = {
    en: {
      step1: 'STEP IN.',
      step2: 'POSE BIG.',
      step3: 'OWN THE',
      step4: 'SCENE.',
      begin: 'BEGIN'
    },
    ar: {
      step1: 'ادخل',
      step2: 'وقف بكل قوة',
      step3: 'امتلك',
      step4: 'المشهد',
      begin: 'ابدأ'
    }
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-black">
      <div
        className={`w-[390px] h-[780px] rounded-2xl bg-gradient-to-b from-red-500 via-red-600 to-red-800 flex flex-col items-center px-6 
        ${lang === 'ar' ? 'rtl' : ''}`}
        dir={lang === 'ar' ? 'rtl' : 'ltr'}
      >
        {/* Logo */}
        <div className="mt-10">
          <Image src="/logo-pringles.webp" alt="Pringles" width={160} height={80} />
        </div>

        {/* Text */}
        <div className="mt-14 text-center text-white font-extrabold leading-tight">
          <p className="text-yellow-400 text-4xl">{text[lang].step1}</p>
          <p className="text-yellow-400 text-4xl">{text[lang].step2}</p>
          <p className="text-white text-5xl">{text[lang].step3}</p>
          <p className="text-white text-5xl">{text[lang].step4}</p>
        </div>

        <div className="flex-1" />

        {/* Begin Button */}
        <button
          onClick={() => router.push('/user/frames')}
          className="w-full py-4 rounded-full bg-white text-red-600 font-bold text-xl shadow-lg active:scale-95 transition"
        >
          {text[lang].begin}
        </button>

        {/* Language Toggle */}
        <div className="flex items-center gap-3 text-white mt-5 mb-8">
          <span className={`text-sm ${lang === 'en' ? 'font-bold' : ''}`}>EN</span>

          <div
            onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}
            className="w-12 h-6 bg-red-400 rounded-full relative cursor-pointer"
          >
            <div
              className={`w-5 h-5 bg-white rounded-full absolute top-0.5 transition-all 
              ${lang === 'en' ? 'left-0.5' : 'left-6'}`}
            />
          </div>

          <span className={`text-sm ${lang === 'ar' ? 'font-bold' : ''}`}>AR</span>
        </div>
      </div>
    </main>
  )
}
