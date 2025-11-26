import {sanityFetch} from '@/sanity/lib/live'
import {legalPageQuery} from '@/sanity/lib/queries'
import {cookies} from 'next/headers'
import PortableText from '@/app/components/shared/PortableText'
import {getDictionary} from '@/app/dictionaries/common'
import {Page} from '../layout'

// دالة مساعدة لجلب وعرض أي صفحة قانونية
async function LegalPageContent({slug}: {slug: string}) {
  const {data} = await sanityFetch({
    query: legalPageQuery,
    params: {slug},
  })
  const page = data as unknown as Page

  const dict = await getDictionary()
  const cookieStore = await cookies()
  const lang = cookieStore.get('NEXT_LOCALE')?.value || 'ar'
  const isRTL = lang === 'ar'

  if (!page) return <div className="text-white">{dict.legal.notFound}</div>

  const title = isRTL ? page.title_ar : page.title_en
  const content = isRTL ? page.content_ar : page.content_en

  return (
    <article className="prose prose-invert prose-p:text-sadeem-gray prose-headings:text-white max-w-none">
      <h1 className="text-3xl font-bold mb-2">{title}</h1>
      {page.lastUpdated && (
        <p className="text-sm text-gray-500 mb-8">
          {dict.legal.lastUpdated} {page.lastUpdated}
        </p>
      )}

      {/* عرض المحتوى الغني المنسق */}
      {content && <PortableText value={content} />}
    </article>
  )
}

// صفحة الخصوصية
export default function PrivacyPage() {
  return <LegalPageContent slug="privacy" />
}
