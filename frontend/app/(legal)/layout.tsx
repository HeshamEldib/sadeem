import {getDictionary} from '@/app/dictionaries/common'
import LegalSidebarLinks from '../components/layout/LegalSidebarLinks'
import { BlockContent } from '@/sanity.types'
import { PortableTextBlock } from 'next-sanity'

export interface Page {
  title_ar: string
  title_en: string
  content_ar: PortableTextBlock[]
  content_en: PortableTextBlock[]
  lastUpdated: string | null
}
export default async function LegalLayout({children}: {children: React.ReactNode}) {
  const dict = await getDictionary()

  const links = [
    {href: '/privacy', label: dict.legal.sidebar.privacy},
    {href: '/terms', label: dict.legal.sidebar.terms},
    {href: '/returns', label: dict.legal.sidebar.returns},
  ]

  return (
    <div className="min-h-screen bg-sadeem-dark text-sadeem-light pt-32 pb-20">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-12 gap-12 lg:gap-20">
          {/* 1. القائمة الجانبية */}
          <aside className="md:col-span-3 lg:col-span-3">
            <div className="sticky top-32">
              <h3 className="text-white font-bold mb-6 text-lg px-4 border-s-2 border-white/20">
                {dict.legal.sidebar.title}
              </h3>
              <LegalSidebarLinks links={links} />
            </div>
          </aside>

          {/* 2. المحتوى (الصفحة المختارة) */}
          <div className="md:col-span-9 lg:col-span-8">
            <div className="bg-sadeem-card p-8 md:p-12 rounded-sm border border-white/5">
              {children}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
