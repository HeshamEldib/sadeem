import {defineQuery} from 'next-sanity'

const productFields = `
  _id,
  name_ar,
  name_en,
  slug,
  price,
  "rating": math::avg(*[_type == "review" && product._ref == ^._id].rating),
  "imageUrl": image.asset->url,
  "hoverImageUrl": hoverImage.asset->url,
  "reviewsCount": count(*[_type == "review" && product._ref == ^._id])
`

export const productsQuery = defineQuery(`*[_type == "product"]{
  ${productFields},
  "sizes": sizes
}`)

// استعلام البحث عن المنتجات
export const searchProductsQuery = defineQuery(`
  *[_type == "product" && name match $keyword + "*"] {
    ${productFields}
  }
`)

// 1. المنتجات الجديدة (آخر 4 منتجات تمت إضافتها)
export const newArrivalsQuery = defineQuery(`
  *[_type == "product"] | order(_createdAt desc) [0...9] {
    ${productFields}
  }
`)

// 2. الأكثر مبيعاً (يمكننا جلب 4 منتجات بترتيب مختلف، مثلاً الأغلى سعراً أو الأقدم)
export const bestSellersQuery = defineQuery(`
  *[_type == "product"] | order(price desc) [0...9] {
    ${productFields}
  }
`)

export const allProductsPageQuery = defineQuery(`
  *[_type == "product"] | order(_createdAt desc) {
    ${productFields}
  }
`)

// 1. تعريف شرط الفلترة الموحد (لإعادة استخدامه)
const filterConditions = `*[_type == "product" 
  && ($minPrice == null || price >= $minPrice) 
  && ($maxPrice == null || price <= $maxPrice)
]`

// 2. استعلام الترتيب حسب الأحدث (الافتراضي)
export const productsSortedNewestQuery = defineQuery(`
  ${filterConditions} | order(_createdAt desc) {
    ${productFields}
  }
`)

// 3. استعلام الترتيب: السعر من الأقل للأعلى
export const productsSortedPriceAscQuery = defineQuery(`
  ${filterConditions} | order(price asc) {
    ${productFields}
  }
`)

// 4. استعلام الترتيب: السعر من الأعلى للأقل
export const productsSortedPriceDescQuery = defineQuery(`
  ${filterConditions} | order(price desc) {
    ${productFields}
  }
`)

// شرط البحث المتقدم (نص + سعر)
const searchConditions = `*[_type == "product" 
  && (name_ar match $keyword + "*" || name_en match $keyword + "*")
  && ($minPrice == null || price >= $minPrice) 
  && ($maxPrice == null || price <= $maxPrice)
]`

// استعلامات البحث المرتبة (3 أنواع)
export const searchSortedNewestQuery = defineQuery(`
  ${searchConditions} | order(_createdAt desc) { ${productFields} }
`)

export const searchSortedPriceAscQuery = defineQuery(`
  ${searchConditions} | order(price asc) { ${productFields} }
`)

export const searchSortedPriceDescQuery = defineQuery(`
  ${searchConditions} | order(price desc) { ${productFields} }
`)

// استعلام تفاصيل المنتج الواحد
export const productQuery = defineQuery(`
  *[_type == "product" && slug.current == $slug][0] {
    _id,
    name_ar, name_en,
    price,
    "rating": math::avg(*[_type == "review" && product._ref == ^._id].rating),
    sizes,
    colors,
    description_ar, description_en,
    "images": images[].asset->url,
    "imageUrl": image.asset->url,
    "hoverImageUrl": hoverImage.asset->url,
    material_ar, material_en,
    fit_ar, fit_en,
    care_ar, care_en,
    "reviewsCount": count(*[_type == "review" && product._ref == ^._id]),
    
    // 2. منتجات مشابهة (نستثني المنتج الحالي)
    "related": *[_type == "product" && slug.current != $slug][0...8] {
      ${productFields}
    },

    // 3. المراجعات الخاصة بهذا المنتج
    "reviews": *[_type == "review" && product._ref == ^._id] | order(createdAt desc) {
      _id,
      name,
      email,
      rating,
      comment,
      createdAt
    }
  }
`)


export const legalPageQuery = defineQuery(`
  *[_type == "legalPage" && slug.current == $slug][0] {
    title_ar, title_en,
    content_ar, content_en,
    lastUpdated
  }
`);