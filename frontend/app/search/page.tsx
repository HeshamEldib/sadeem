import {sanityFetch} from '@/sanity/lib/live'
import {
  searchSortedNewestQuery,
  searchSortedPriceAscQuery,
  searchSortedPriceDescQuery,
} from '@/sanity/lib/queries'
import SearchInput from '@/app/components/shared/SearchInput'
import {getDictionary} from '@/app/dictionaries/common'
import {cookies} from 'next/headers'
import MainCard from '@/app/components/product/MainCard'
import ProductToolbar from '@/app/components/product/ProductToolbar'

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{[key: string]: string | undefined}>
}) {
  const params = await searchParams
  const queryText = params.q || ''
  const sort = params.sort || 'newest'
  const minPrice = params.min ? Number(params.min) : null
  const maxPrice = params.max ? Number(params.max) : null

  // 1. اختيار الاستعلام المناسب
  const query =
    sort === 'price_asc'
      ? searchSortedPriceAscQuery
      : sort === 'price_desc'
        ? searchSortedPriceDescQuery
        : searchSortedNewestQuery

  // 2. جلب البيانات (فقط إذا كان هناك نص بحث)
  const {data: products} = queryText
    ? await sanityFetch({
        query: query,
        params: {keyword: queryText, minPrice, maxPrice},
      })
    : {data: []}

  const dict = await getDictionary()
  const cookieStore = await cookies()
  const lang = cookieStore.get('NEXT_LOCALE')?.value || 'ar'

  return (
    <main className="min-h-screen bg-sadeem-dark text-sadeem-light pt-40 pb-20 px-6">
      <div className="container">
        {/* 1. شريط البحث */}
        <SearchInput placeholder={dict.search.placeholder} />

        {/* 2. المحتوى (يظهر فقط عند البحث) */}
        {queryText && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
            {/* عنوان النتائج */}
            <div className="text-center mb-8">
              <p className="text-sadeem-gray">
                {dict.search.resultsFor}{' '}
                <span className="text-white font-bold text-xl">&quot;{queryText}&quot;</span>
              </p>
            </div>

            {/* شريط الفلترة والترتيب (يعمل الآن مع البحث) */}
            <ProductToolbar count={products.length} dict={dict.productsPage} lang={lang} />

            {/* شبكة النتائج */}
            {products.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12 mt-8">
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
              <div className="text-center py-20 border border-white/5 rounded-lg bg-sadeem-card/50 mt-8">
                <p className="text-gray-400 text-lg">{dict.search.noResults}</p>
                <p className="text-gray-600 text-sm mt-2">
                  حاول استخدام كلمات مفتاحية مختلفة أو عامة.
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </main>
  )
}
