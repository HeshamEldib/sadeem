'use client'

import Image from 'next/image'
import {Carousel, CarouselContent, CarouselItem, type CarouselApi} from '@/components/ui/carousel'
import {useEffect, useState} from 'react'
import {cn} from '@/lib/utils'

export default function ProductGallery({images, lang}: {images: string[]; lang?: string}) {
  if (!images.length) return null

  return (
    <div>
      <div className="hidden sm:grid grid-cols-1 sm:grid-cols-2 gap-4">
        {images.map((img, index) => (
          <div
            key={index}
            // الصورة الأولى تأخذ العرض الكامل في الموبايل، أو نجعلهم كلهم مربعات
            className={`relative aspect-[3/4] w-full bg-gray-900 rounded-sm overflow-hidden border border-white/5 ${
              // يمكننا جعل الصورة الأولى (أو الثالثة) تأخذ عمودين لإكسار الملل (اختياري)
              // index % 3 === 0 ? "lg:col-span-2" : ""
              ''
            }`}
          >
            <Image
              src={img}
              alt={`View ${index + 1}`}
              fill
              className="object-cover"
              priority={index < 2}
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        ))}
      </div>

      <div className="sm:hidden mt-4">
        <GalleyMobile images={images} lang={lang} />
      </div>
    </div>
  )
}

interface GalleyMobileProps {
  images: string[]
  lang?: string
}
function GalleyMobile({images, lang}: GalleyMobileProps) {
  const direction = lang === 'ar' ? 'rtl' : 'ltr'

  const [api, setApi] = useState<CarouselApi>()
  const [current, setCurrent] = useState(0)
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!api) {
      return
    }

    setCount(api.scrollSnapList().length)
    setCurrent(api.selectedScrollSnap() + 1)

    api.on('select', () => {
      setCurrent(api.selectedScrollSnap() + 1)
    })
  }, [api])

  return (
    <div className="mx-auto">
      <Carousel
        setApi={setApi}
        opts={{
          align: 'start',
          direction: direction,
        }}
        className="w-full"
      >
        <CarouselContent>
          {images.map((img, index) => (
            <CarouselItem key={index} className="cursor-grab">
              <div
                key={index}
                className="relative aspect-[3/4] w-full bg-gray-900 rounded-sm overflow-hidden border border-white/5"
              >
                <Image src={img} alt={`View ${index + 1}`} fill className="object-cover" />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>

      <div className="flex justify-center gap-2 mt-3">
        {/* إنشاء مصفوفة وهمية بعدد الشرائح */}
        {Array.from({length: count}).map((_, index) => (
          <button
            key={index}
            onClick={() => api?.scrollTo(index)} // عند الضغط، اذهب للشريحة
            className={cn(
              'h-1.5 rounded-full transition-all duration-300',
              // إذا كانت الشريحة نشطة، اجعلها عريضة وبيضاء، وإلا فاجعلها نقطة رمادية
              current === index + 1 ? 'w-2 h-2 bg-white' : 'w-1.5 bg-white/20 hover:bg-white/40',
            )}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  )
}
