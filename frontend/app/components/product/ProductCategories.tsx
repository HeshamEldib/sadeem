import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel'
import MainCard from './MainCard'
import {Button} from '@/components/ui/button'
import Link from 'next/link'
import {ArrowRight} from 'lucide-react'
import {cn} from '@/lib/utils'
import { Product } from '@/app/product/[slug]/page'

interface ProductCardProps {
  title: string
  products?: Product[]
  currency: string
  lang: string
  viewAllLink?: string
  viewAllText?: string
  classNames?: {title?: string}
}
export default function ProductCategories({
  title,
  products,
  currency,
  lang,
  viewAllLink,
  viewAllText,
  classNames,
}: ProductCardProps) {
  const direction = lang === 'ar' ? 'rtl' : 'ltr'

  return (
    <section className="mb-25 px-4">
      <div className="container relative">
        <h2
          className={cn(
            'text-xl sm:text-2xl lg:text-3xl font-bold mb-5 md:mb-8 lg:mb-10 text-white',
            classNames?.title,
          )}
        >
          {title}
        </h2>

        <Carousel
          opts={{
            align: 'start',
            direction: direction,
          }}
          className="w-full"
        >
          <CarouselContent className="-ml-1">
            {products?.map((product, index) => (
              <CarouselItem
                key={index}
                className="pl-1 basis-[85%] sm:basis-2/5 md:basis-1/3 lg:basis-1/4"
              >
                <div className="p-3">
                  <MainCard product={product} currency={currency} lang={lang} />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>

          <div className="hidden md:block">
            <CarouselPrevious
              size="lg"
              variant="outline"
              className="left-0 rtl:right-0 rtl:left-auto rtl:rotate-180 p-7"
            />
            <CarouselNext
              size="lg"
              variant="outline"
              className="right-0 rtl:left-0 rtl:right-auto rtl:rotate-180 p-7"
            />
          </div>
        </Carousel>

        {viewAllLink && viewAllText && (
          <Link href={viewAllLink} className="group mt-7 block w-fit">
            <Button className="flex items-center gap-2">
              <span className="uppercase tracking-widest text-xs font-bold">{viewAllText}</span>
              {/* السهم يدور تلقائياً في العربي بفضل rtl:rotate-180 */}
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1 rtl:rotate-180" />
            </Button>
          </Link>
        )}
      </div>
    </section>
  )
}
