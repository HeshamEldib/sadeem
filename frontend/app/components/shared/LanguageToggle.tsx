'use client'

import {useRouter} from 'next/navigation'
import {getCookie, setCookie} from 'cookies-next'
import {useEffect, useState} from 'react'
import {Button} from '@/components/ui/button' // استيراد زر Shadcn

export default function LanguageToggle() {
  const router = useRouter()
  const [language, setLanguage] = useState('ar') // الافتراضي عربي

  // التأكد من اللغة الحالية عند تحميل الصفحة
  useEffect(() => {
    const currentLang = (getCookie('NEXT_LOCALE') as string) || 'ar'
    setLanguage(currentLang)
  }, [])

  const toggleLanguage = () => {
    const newLang = language === 'ar' ? 'en' : 'ar'

    // 1. حفظ اللغة الجديدة في الكوكيز
    setCookie('NEXT_LOCALE', newLang, {maxAge: 60 * 60 * 24 * 365}) // سنة كاملة

    // 2. تحديث الحالة
    setLanguage(newLang)

    // 3. تحديث الصفحة لتطبيق التغييرات (اتجاه الصفحة والنصوص)
    router.refresh()
  }

  return (
    <Button
      variant="ghost" // شفاف وبدون خلفية
      size="icon" // حجم أيقونة (مربع)
      onClick={toggleLanguage}
      className="w-9 h-9 rounded-full text-base font-bold tracking-widest text-white hover:bg-white/10 hover:text-white"
      aria-label="Switch Language"
    >
      {/* إذا كانت اللغة عربية، اعرض EN، والعكس */}
      {language === 'ar' ? 'EN' : 'AR'}
    </Button>
  )
}
