import {getDictionary} from '../dictionaries/common'
import {cookies} from 'next/headers'
import CheckoutForm from '@/app/components/cart/CheckoutForm'

export default async function CheckoutPage() {
  const dict = await getDictionary()
  const cookieStore = await cookies()
  const lang = cookieStore.get('NEXT_LOCALE')?.value || 'ar'

  return (
    <main className="min-h-screen bg-sadeem-dark text-sadeem-light pt-32 pb-20">
      <div className="container">
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-10 font-sans tracking-wide">
          {dict.checkout.title}
        </h1>

        {/* استدعاء نموذج الدفع */}
        <CheckoutForm dict={dict} lang={lang} />
      </div>
    </main>
  )
}
