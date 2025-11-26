import {MetadataRoute} from 'next'
import {sanityFetch} from '@/sanity/lib/live'
import {defineQuery} from 'next-sanity'
import {headers} from 'next/headers'

// استعلام لجلب كل المنتجات الموجودة
const productsSitemapQuery = defineQuery(`
  *[_type == "product" && defined(slug.current)] {
    "slug": slug.current,
    _updatedAt
  }
`)

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const {data: products} = await sanityFetch({
    query: productsSitemapQuery,
  })

  const headersList = await headers()
  const domain = headersList.get('host') as string
  const protocol = process.env.NODE_ENV === 'development' ? 'http' : 'https'
  const baseUrl = `${protocol}://${domain}`

  const sitemap: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1,
    },
  ]

  if (products && products.length > 0) {
    products.forEach((product: any) => {
      sitemap.push({
        url: `${baseUrl}/product/${product.slug}`, // لاحظ أننا سنستخدم product/ في الرابط
        lastModified: new Date(product._updatedAt),
        changeFrequency: 'weekly',
        priority: 0.8,
      })
    })
  }

  return sitemap
}
