import {sanityFetch} from '@/sanity/lib/live'
import {
  productsSortedNewestQuery,
  productsSortedPriceAscQuery,
  productsSortedPriceDescQuery,
} from '@/sanity/lib/queries'
import {getDictionary} from '@/app/dictionaries/common'
import {cookies} from 'next/headers'
import ProductToolbar from '@/app/components/product/ProductToolbar'
import MainCard from '../components/product/MainCard'

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{[key: string]: string | undefined}>
}) {
  const params = await searchParams
  const sort = params.sort || 'newest'
  const minPrice = params.min ? Number(params.min) : null
  const maxPrice = params.max ? Number(params.max) : null

  const query =
    sort === 'price_asc'
      ? productsSortedPriceAscQuery
      : sort === 'price_desc'
        ? productsSortedPriceDescQuery
        : productsSortedNewestQuery

  // تنفيذ الاستعلام المختار (لم نعد بحاجة لتمرير sort كـ param)
  const {data: products} = await sanityFetch({
    query: query,
    params: {minPrice, maxPrice},
  })

  const dict = await getDictionary()
  const cookieStore = await cookies()
  const lang = cookieStore.get('NEXT_LOCALE')?.value || 'ar'

  return (
    <main className="min-h-screen bg-sadeem-dark text-sadeem-light pt-32 pb-20">
      <div className="container">
        {/* 1. الهيدر البسيط للصفحة */}
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 font-sans tracking-wide">
            {dict.productsPage.title}
          </h1>
          <p className="text-sadeem-gray text-lg font-light">{dict.productsPage.description}</p>
        </div>

        {/* 2. شريط الأدوات (Toolbar) */}
        <ProductToolbar count={products.length} dict={dict.productsPage} lang={lang} />

        {products.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
            {products.map((product: any) => (
              <MainCard
                key={product._id}
                product={product}
                currency={dict.product.currency}
                lang={lang}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 text-gray-500">لا توجد منتجات تطابق اختيارك.</div>
        )}
      </div>
    </main>
  )
}
