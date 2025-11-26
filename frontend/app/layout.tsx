import './globals.css'
import {SpeedInsights} from '@vercel/speed-insights/next'
import type {Metadata} from 'next'
import {Almarai} from 'next/font/google' // يمكنك تغيير الخط لاحقاً
import {VisualEditing} from 'next-sanity'
import {Toaster} from 'sonner'
import {SanityLive} from '@/sanity/lib/live'
import Header from '@/app/components/layout/Header'
import Footer from '@/app/components/layout/Footer' // سنعدله أيضاً
import {draftMode} from 'next/headers'
import {cookies} from 'next/headers'
import CartSheet from './components/cart/CartSheet'
import {getDictionary} from './dictionaries/common'

// بيانات الميتا الثابتة لـ سديم
export const metadata: Metadata = {
  title: 'Sadeem',
  description: 'متجر سديم للملابس الفاخرة - أناقة بلا مجهود.',
}

const almarai = Almarai({
  subsets: ['arabic'],
  weight: ['300', '400', '700', '800'],
  variable: '--font-almarai',
  display: 'swap',
})

export default async function RootLayout({children}: {children: React.ReactNode}) {
  const {isEnabled: isDraftMode} = await draftMode()

  const dict = await getDictionary()
  const cookieStore = await cookies()
  const lang = cookieStore.get('NEXT_LOCALE')?.value || 'ar'
  const dir = lang === 'ar' ? 'rtl' : 'ltr'

  return (
    <html lang={lang} dir={dir} className={`${almarai.variable} bg-[#0B1019] text-[#E2E2E2]`}>
      <body>
        <section className="font-sans antialiased min-h-screen">
          <Toaster />
          {/* تفعيل وضع التعديل المباشر إذا كنت مسجلاً الدخول */}
          {isDraftMode && <VisualEditing />}
          <SanityLive />

          {/* الهيدر والفوتر ومحتوى الصفحة */}
          <Header />
          <main>{children}</main>
          <Footer />
        </section>

        <CartSheet lang={lang} dict={dict.card} />
        <SpeedInsights />
      </body>
    </html>
  )
}
