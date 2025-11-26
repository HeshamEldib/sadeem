import {sanityFetch} from '@/sanity/lib/live' // دالة الجلب المجهزة
import {bestSellersQuery, newArrivalsQuery} from '@/sanity/lib/queries' // الاستعلام الذي كتبناه
import {getDictionary} from './dictionaries/common'
import {cookies} from 'next/headers'
import Hero from './components/home/Hero'
import ProductCategories from './components/product/ProductCategories'
import AboutSection from './components/home/AboutSection'

export default async function Home() {
  const [newArrivals, bestSellers, dict] = await Promise.all([
    sanityFetch({query: newArrivalsQuery}),
    sanityFetch({query: bestSellersQuery}),
    getDictionary(),
  ])

  const cookieStore = await cookies()
  const lang = cookieStore.get('NEXT_LOCALE')?.value || 'ar'

  return (
    <main className="min-h-screen bg-[#0B1019] text-[#E2E2E2] pt-20">
      <Hero dict={dict.home.hero} lang={lang} />

      <ProductCategories
        title={dict.home.newArrivals}
        products={newArrivals.data}
        currency={dict.product.currency}
        lang={lang}
        viewAllLink="/products"
        viewAllText={dict.home.viewAll}
      />
      <ProductCategories
        title={dict.home.bestSellers}
        products={bestSellers.data}
        currency={dict.product.currency}
        lang={lang}
        viewAllLink="/products"
        viewAllText={dict.home.viewAll}
      />

      <AboutSection dict={dict.home.about} lang={lang} />
    </main>
  )
}
