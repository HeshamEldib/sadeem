import {MetadataRoute} from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: '/studio/', // لا نريد أرشفة لوحة التحكم
    },
    sitemap: 'https://sadeem.com/sitemap.xml', // غيّر الدومين عند النشر
  }
}
