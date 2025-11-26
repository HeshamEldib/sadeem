import Image from "next/image"
import { getDictionary } from "../dictionaries/common"
import { cookies } from "next/headers"

export default async function AboutPage() {
  const dict = await getDictionary()
  const cookieStore = await cookies()
  const lang = cookieStore.get('NEXT_LOCALE')?.value || 'ar'
  const isRTL = lang === 'ar'

  return (
    <main className="min-h-screen bg-sadeem-dark text-sadeem-light pt-28 pb-20">
      
      <div className="container max-w-4xl">
        
        {/* 1. العنوان الرئيسي */}
        <div className="text-center mb-16 space-y-4">
          <h1 className="text-4xl md:text-6xl font-bold tracking-wide text-white font-sans">
            {dict.aboutPage.title}
          </h1>
          <p className="text-xl text-sadeem-gray font-light">
            {dict.aboutPage.subtitle}
          </p>
        </div>

        {/* 2. الصورة الكبيرة */}
        <div className="relative aspect-[16/9] w-full mb-20 overflow-hidden rounded-sm border border-white/10">
          <Image
            src="/images/about-2.png"
            alt="Sadeem Story"
            fill
            className="object-cover opacity-80 hover:scale-105 transition-transform duration-[2s]"
          />
        </div>

        {/* 3. القصة */}
        <div className="grid md:grid-cols-12 gap-10 items-start mb-24 border-b border-white/5 pb-16">
          <div className="md:col-span-4">
             <h2 className={`text-2xl font-bold text-white border-white/20 pb-2 ${isRTL ? 'border-r-4 pr-4' : 'border-l-4 pl-4'}`}>
               {dict.aboutPage.storyTitle}
             </h2>
          </div>
          <div className="md:col-span-8">
            <p className="text-lg leading-relaxed text-gray-300 font-light">
              {dict.aboutPage.storyText}
            </p>
          </div>
        </div>

        {/* 4. قيمنا (Values) */}
        <div>
          <h2 className="text-3xl font-bold text-center text-white mb-12">
            {dict.aboutPage.valuesTitle}
          </h2>
          
          <div className="grid sm:grid-cols-3 gap-8">
            {dict.aboutPage.values.map((value: any, index: number) => (
              <div key={index} className="bg-sadeem-card p-8 rounded-sm border border-white/5 hover:border-white/20 transition-colors">
                <h3 className="text-xl font-bold text-white mb-3">
                  {value.title}
                </h3>
                <p className="text-sm text-gray-400 leading-relaxed">
                  {value.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </main>
  )
}