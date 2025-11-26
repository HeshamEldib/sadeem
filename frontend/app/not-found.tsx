import Link from 'next/link'
import {Button} from '@/components/ui/button'
import {getDictionary} from './dictionaries/common'
import {cookies} from 'next/headers'
import {ArrowRight, ArrowLeft} from 'lucide-react'

export default async function NotFound() {
  const cookieStore = await cookies()
  const lang = cookieStore.get('NEXT_LOCALE')?.value || 'ar'
  const isRTL = lang === 'ar'
  const dict = await getDictionary()

  return (
    <div className="min-h-screen bg-sadeem-dark flex flex-col items-center justify-center text-center px-6 relative overflow-hidden">
      {/* خلفية جمالية خفيفة (تأثير ضوئي) */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-white/5 rounded-full blur-3xl pointer-events-none opacity-20" />

      <div className="relative z-10 space-y-8 max-w-lg">
        {/* رقم الخطأ بتصميم كبير وهادئ */}
        <h1 className="text-[8rem] font-bold text-white/5 leading-none font-sans select-none">
          {dict.errors.notFound.code}
        </h1>

        <div className="space-y-4 -mt-10">
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            {dict.errors.notFound.title}
          </h2>
          <p className="text-sadeem-gray text-lg font-light leading-relaxed">
            {dict.errors.notFound.desc}
          </p>
        </div>

        <Button
          asChild
          size="lg"
          className="bg-white text-sadeem-dark hover:bg-gray-200 rounded-sm px-8 h-12"
        >
          <Link href="/" className="flex items-center gap-2">
            {isRTL ? <ArrowRight className="w-4 h-4" /> : <ArrowLeft className="w-4 h-4" />}
            {dict.errors.notFound.button}
          </Link>
        </Button>
      </div>
    </div>
  )
}
