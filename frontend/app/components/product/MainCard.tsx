import Image from 'next/image'
import {Card, CardContent, CardHeader, CardTitle} from '@/components/ui/card'
import {Star} from 'lucide-react'
import Link from 'next/link'
import {Product} from '@/app/product/[slug]/page'

interface MainCardProps {
  product: Product
  currency: string
  lang?: string
}
export default function MainCard({product, currency, lang}: MainCardProps) {
  const name = lang === 'ar' ? product.name_ar : product.name_en

  return (
    <Card className="bg-sadeem-card border-white/10 group cursor-pointer overflow-hidden rounded-sm">
      <Link href={`/product/${product.slug.current}`} aria-label={name}>
        <CardHeader className="p-0 aspect-[4/4.5] relative overflow-hidden">
          {product.imageUrl ? (
            <Image
              src={product.imageUrl}
              alt={name}
              fill
              className="object-cover transition-opacity duration-500 ease-in-out opacity-100 group-hover:opacity-0"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            />
          ) : null}

          {product.hoverImageUrl ? (
            <Image
              src={product.hoverImageUrl}
              alt={`${name} - view 2`}
              fill
              className="object-cover absolute inset-0 transition-opacity duration-500 ease-in-out opacity-0 group-hover:opacity-100"
            />
          ) : (
            product.imageUrl && (
              <Image
                src={product.imageUrl}
                alt={name}
                fill
                className="object-cover absolute inset-0 opacity-0"
              />
            )
          )}
        </CardHeader>

        <CardContent className="p-4 flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <p className="text-lg font-bold text-[#FFD700] drop-shadow-sm">
              {product.price} <span className="text-xs font-normal text-white/60">{currency}</span>
            </p>

            <div className="flex items-center gap-1 bg-white/5 px-2 py-1 rounded-full">
              <Star className="w-3 h-3 fill-yellow-500 text-yellow-500" />
              <span className="text-xs text-gray-300 font-mono pt-0.5">{product.rating || 5}</span>
            </div>
          </div>

          <CardTitle className="text-base font-normal text-gray-100 group-hover:text-white transition-colors line-clamp-1">
            {name}
          </CardTitle>
        </CardContent>
      </Link>
    </Card>
  )
}
