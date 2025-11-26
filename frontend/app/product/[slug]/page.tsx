import dynamic from 'next/dynamic'
import {Metadata} from 'next'
import {notFound} from 'next/navigation'
import {sanityFetch} from '@/sanity/lib/live'
import {productQuery} from '@/sanity/lib/queries'
import {getDictionary} from '@/app/dictionaries/common'
import {cookies} from 'next/headers'
import ProductOptions from '@/app/components/product/ProductOptions'
import PortableText from '@/app/components/shared/PortableText'
import ProductGallery from '@/app/components/product/ProductGallery' // المكون الجديد
import {Star} from 'lucide-react'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import ProductFeatures from '@/app/components/product/ProductFeatures'
import {defineQuery, PortableTextBlock, toPlainText} from 'next-sanity'
const ProductReviews = dynamic(() => import('@/app/components/product/ProductReviews'), {
  loading: () => <p className="text-center py-10">جاري تحميل المراجعات...</p>,
  ssr: true // نتركه true لأرشفة جوجل، لكن الكود الجافاسكريبت سيتأخر قليلاً
})
const ProductCategories = dynamic(() => import('@/app/components/product/ProductCategories'))

export interface Product {
  _id: string
  name_ar: string
  name_en: string
  slug: {current: string}
  price: number
  rating?: number
  reviewsCount?: number
  description_ar?: PortableTextBlock[]
  description_en?: PortableTextBlock[]
  imageUrl: string
  hoverImageUrl?: string
  images: string[]
  sizes: string[]
  colors?: string[]
  material_ar?: string
  material_en?: string
  fit_ar?: string
  fit_en?: string
  care_ar?: string[]
  care_en?: string[]
  related?: any[]
  reviews?: any[]
}

// دالة توليد الميتا داتا الديناميكية
export async function generateMetadata({
  params,
}: {
  params: Promise<{slug: string}>
}): Promise<Metadata> {
  const {slug} = await params

  // جلب بيانات المنتج (فقط الحقول التي نحتاجها للـ SEO لسرعة الأداء)
  const {data: product} = await sanityFetch({
    query: defineQuery(`
      *[_type == "product" && slug.current == $slug][0] {
        name_ar, name_en,
        description_ar, description_en,
        "imageUrl": image.asset->url
      }
    `),
    params: {slug},
  })

  if (!product) {
    return {
      title: 'المنتج غير موجود | سديم',
    }
  }

  // تحديد اللغة (يمكنك جلبها من الكوكيز أو افتراضياً)
  // هنا سنضع الإنجليزية والعربية معاً أو نختار واحدة
  const title = `${product.name_ar} | SADEEM`
  const description = product.description_ar
    ? toPlainText(product.description_ar).substring(0, 160) // أول 160 حرف فقط
    : 'تسوق أحدث أزياء سديم الفاخرة.'

  return {
    title: title,
    description: description,
    openGraph: {
      title: title,
      description: description,
      images: product.imageUrl ? [{url: product.imageUrl, width: 800, height: 600}] : [],
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: title,
      description: description,
      images: product.imageUrl ? [product.imageUrl] : [],
    },
  }
}

export default async function ProductPage({params}: {params: Promise<{slug: string}>}) {
  const {slug} = await params

  const {data} = await sanityFetch({
    query: productQuery,
    params: {slug},
  })
  const product = data as unknown as Product

  if (!product) return notFound()

  const relatedProducts = product.related
  const reviews = product.reviews || []

  const dict = await getDictionary()
  const cookieStore = await cookies()
  const lang = cookieStore.get('NEXT_LOCALE')?.value || 'ar'
  const isRTL = lang === 'ar'

  const name = isRTL ? product.name_ar : product.name_en
  const description = isRTL ? product.description_ar : product.description_en

  const material = isRTL ? product.material_ar : product.material_en
  const fit = isRTL ? product.fit_ar : product.fit_en
  const care = isRTL ? product.care_ar : product.care_en

  // تجهيز بيانات JSON-LD
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    'name': name,
    'image': product.imageUrl,
    'description': description ? toPlainText(description) : '',
    'brand': {
      '@type': 'Brand',
      'name': 'Sadeem',
    },
    'offers': {
      '@type': 'Offer',
      'priceCurrency': 'EGP', // أو العملة المستخدمة
      'price': product.price,
      'availability': 'https://schema.org/InStock', // يمكن ربطه بالكمية لاحقاً
      'url': `https://sadeem.com/product/${product.slug}`, // رابط موقعك الحقيقي
    },
    'aggregateRating': product.rating
      ? {
          '@type': 'AggregateRating',
          'ratingValue': product.rating,
          'reviewCount': product.reviewsCount || 1,
        }
      : undefined,
  }
  return (
    <main className="min-h-screen lg:px-2 bg-sadeem-dark text-sadeem-light pt-32 pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{__html: JSON.stringify(jsonLd)}}
      />
      <div className="container">
        <div className="mx-auto grid grid-cols-1 gap-y-5 md:grid-cols-2 md:grid-rows-[auto_1fr] md:gap-y-4 xl:grid-cols-[1.2fr_1fr] 2xl:grid-cols-[auto_540px]">
          <div className="md:hidden">
            <Title product={product} name={name} dict={dict} />
          </div>

          <div>
            <ProductGallery images={product.images} lang={lang} />
          </div>

          {/* المعلومات (Sticky) */}
          <div className="max-md:px-4 md:ps-4 lg:ps-10 xl:ps-[50px]">
            <div className="md:sticky md:top-32">
              <div className="hidden md:block pb-6 mb-4 border-b border-white/10">
                <Title product={product} name={name} dict={dict} />
              </div>

              {/* 3. خيارات المنتج (مقاس، لون، كمية) */}
              <ProductOptions product={product} slug={slug} dict={dict} />

              <ProductInfo
                description={description}
                material={material || ''}
                fit={fit || ''}
                care={care || []}
                lang={lang}
                dict={dict.product.sectionTitles}
              />
            </div>
          </div>
        </div>

        {relatedProducts && relatedProducts.length > 0 && (
          <div className="border-t border-white/10 pt-16">
            <ProductCategories
              title={dict.product.related}
              products={relatedProducts}
              currency={dict.product.currency}
              lang={lang}
              classNames={{title: 'mb-2 md:mb-3 lg:mb-5'}}
            />
          </div>
        )}

        <ProductReviews
          reviews={reviews}
          dict={dict.product.reviews}
          lang={lang}
          productId={product._id}
        />
      </div>
    </main>
  )
}

interface TitleProps {
  product: Product
  name: string
  dict: any
}
function Title({product, name, dict}: TitleProps) {
  return (
    <>
      {product.rating && (
        <a
          href="#reviews"
          className="inline-flex items-center mb-1 gap-2 text-yellow-500 hover:text-yellow-400 transition w-fit"
        >
          <div className="flex gap-0.5">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-3 md:w-4 h-3 md:h-4 ${i < Math.round(product.rating!) ? 'fill-current' : 'opacity-30'}`}
              />
            ))}
          </div>
          <span className="text-xs sm:text-sm font-medium text-gray-400 border-b border-transparent hover:border-gray-400">
            ({product.reviewsCount || 0} {dict.product.rating})
          </span>
        </a>
      )}

      {/* 2. العنوان والسعر (جنباً إلى جنب) */}
      <div className="flex justify-between items-start">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white font-sans leading-tight max-w-[70%]">
          {name}
        </h1>
        <div className="text-xl sm:text-2xl font-bold text-[#FFD700] text-right">
          {product.price}
          <span className="text-sm ms-1 text-white/60 font-normal">{dict.product.currency}</span>
        </div>
      </div>
    </>
  )
}

interface ProductInfoProps {
  description: any
  material: string
  fit: string
  care: string[]
  lang: string
  dict: any
}
function ProductInfo({description, material, fit, care, lang, dict}: ProductInfoProps) {
  return (
    <div className="pb-7">
      <div className="pt-3 mt-10 border-t border-white/20">
        <Accordion type="single" collapsible className="w-full" defaultValue="item-1">
          {/* 1. الوصف النصي */}
          <AccordionItem value="item-1" className="border-white/10">
            <AccordionTrigger className="text-white hover:text-sadeem-gray hover:no-underline text-base">
              {dict.description.title}
            </AccordionTrigger>
            <AccordionContent className="text-sadeem-gray text-sm leading-relaxed">
              {(description && <PortableText value={description} className="text-sadeem-gray" />) ||
                dict.description.default}
            </AccordionContent>
          </AccordionItem>

          {/* 1. الخامة */}
          <AccordionItem value="item-2" className="border-white/10">
            <AccordionTrigger className="text-white hover:text-sadeem-gray hover:no-underline text-base">
              {dict.material.title}
            </AccordionTrigger>
            <AccordionContent className="text-sadeem-gray text-sm leading-relaxed">
              {material || dict.material.default}
            </AccordionContent>
          </AccordionItem>

          {/* 2. القصّة */}
          <AccordionItem value="item-3" className="border-white/10">
            <AccordionTrigger className="text-white hover:text-sadeem-gray hover:no-underline text-base">
              {dict.fit.title}
            </AccordionTrigger>
            <AccordionContent className="text-sadeem-gray text-sm leading-relaxed">
              {fit || dict.fit.default}
            </AccordionContent>
          </AccordionItem>

          {/* 3. العناية */}
          <AccordionItem value="item-4" className="border-white/10">
            <AccordionTrigger className="text-white hover:text-sadeem-gray hover:no-underline text-base">
              {dict.care.title}
            </AccordionTrigger>
            <AccordionContent className="text-sadeem-gray text-sm leading-relaxed">
              <ul className="list-disc list-inside space-y-1">
                {care && care.length > 0 ? (
                  care.map((c: string, i: number) => <li key={i}>{c}</li>)
                ) : (
                  <li>{dict.care.default}</li>
                )}
              </ul>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>

      <ProductFeatures lang={lang} />
    </div>
  )
}
