import Image from 'next/image'
import Link from 'next/link'
import {Button} from '@/components/ui/button'
import {ArrowLeft, ArrowRight} from 'lucide-react'

interface AboutSectionProps {
  dict: {
    title: string
    description: string
    button: string
  }
  lang: string
}

export default function AboutSection({dict, lang}: AboutSectionProps) {
  const isRTL = lang === 'ar'

  return (
    <section className="py-24 bg-sadeem-dark border-t border-white/8 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center gap-12 lg:gap-20">
          <div className="w-full md:w-1/2 relative aspect-[4/5] group">
            <div className="absolute inset-0 bg-white/5 transform translate-x-4 translate-y-4 rounded-sm transition-transform duration-500 group-hover:translate-x-2 group-hover:translate-y-2" />
            <div className="relative h-full w-full overflow-hidden rounded-sm border border-white/10">
              <Image
                src="/images/about-2.png"
                alt="Sadeem Philosophy"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
          </div>

          {/* 2. النص (يأخذ النصف الآخر) */}
          <div className="w-full md:w-1/2 text-center md:text-start">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 font-sans tracking-wide">
              {dict.title}
            </h2>
            <p className="text-lg text-sadeem-gray leading-relaxed mb-8 font-light">
              {dict.description}
            </p>

            <Button
              asChild
              variant="outline"
              className="border-white/20 text-white hover:bg-white hover:text-sadeem-dark px-8 py-6 text-base rounded-none transition-all"
            >
              <Link href="/about">
                {dict.button}
                {isRTL ? (
                  <ArrowLeft className="mr-2 w-4 h-4" />
                ) : (
                  <ArrowRight className="ml-2 w-4 h-4" />
                )}
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
