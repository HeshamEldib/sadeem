'use client'
import {Carousel, CarouselContent, CarouselItem} from '@/components/ui/carousel'
import Image from 'next/image'
import {useRef} from 'react'
import Autoplay from 'embla-carousel-autoplay'
import {Button} from '@/components/ui/button'
import Link from 'next/link'
import {ArrowLeft, ArrowRight} from 'lucide-react'

interface DictProps {
  id: number
  image: string
  headline: string
  subheadline: string
  cta: string
}
interface HeroProps {
  dict: DictProps[]
  lang: string
}

export default function Hero({dict, lang}: HeroProps) {
  const isRTL = lang === 'ar'
  const plugin = useRef(
    Autoplay({delay: 5000, stopOnInteraction: false}), // زدنا الوقت قليلاً ليقرأ المستخدم النص
  )

  return (
    <section className="relative w-full h-[calc(100vh-5rem)] overflow-hidden bg-sadeem-darker mb-50">
      <Carousel
        plugins={[plugin.current]}
        className="w-full h-full absolute inset-0"
        opts={{
          loop: true,
          align: 'start',
          direction: isRTL ? 'rtl' : 'ltr',
        }}
      >
        <CarouselContent className="h-full ml-0">
          {dict.map((slide, index) => (
            <CarouselItem key={index} className="h-full pl-0 relative basis-full">
              <div className="absolute inset-0 w-full h-full">
                <Image
                  src={slide.image}
                  alt={slide.headline}
                  fill
                  // className="opacity-70"
                  className="object-cover md:object-fill opacity-70"
                  priority={index === 0}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1019] via-[#0B1019]/30 to-transparent" />
              </div>

              <HeroText slide={slide} lang={lang} />
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </section>
  )
}

interface HeroTextProps {
  slide: DictProps
  lang: string
}
function HeroText({slide, lang}: HeroTextProps) {
  const isRTL = lang === 'ar'

  return (
    <div className="relative z-20 px-20 h-full flex flex-col justify-center items-start">
      <div className="max-w-2xl space-y-6">
        <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight tracking-tight drop-shadow-lg animate-in fade-in slide-in-from-bottom-4 duration-700">
          {slide.headline}
        </h1>

        <p className="text-lg md:text-xl text-gray-100 font-light leading-relaxed max-w-lg drop-shadow-md animate-in fade-in slide-in-from-bottom-5 duration-1000 delay-100">
          {slide.subheadline}
        </p>

        <div className="pt-6 animate-in fade-in zoom-in-95 duration-1000 delay-200">
          <Button
            asChild
            size="lg"
            className="bg-white text-sadeem-dark hover:bg-gray-200 text-base px-10 py-7 rounded-none transition-transform hover:scale-105 duration-300"
          >
            <Link href="/products">
              {slide.cta}
              {isRTL ? (
                <ArrowLeft className="mr-2 w-5 h-5" />
              ) : (
                <ArrowRight className="ml-2 w-5 h-5" />
              )}
            </Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
