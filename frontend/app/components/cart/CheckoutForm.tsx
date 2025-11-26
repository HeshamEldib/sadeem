'use client'

import {useState, useEffect} from 'react'
import {useCartStore} from '@/store/cartStore'
import {Button} from '@/components/ui/button'
import {Input} from '@/components/ui/input'
import {Label} from '@/components/ui/label'
import {Textarea} from '@/components/ui/textarea'
import Image from 'next/image'
import {useRouter} from 'next/navigation'
import {toast} from 'sonner'
import {Loader2} from 'lucide-react'

interface CheckoutProps {
  dict: any
  lang: string
}

export default function CheckoutForm({dict, lang}: CheckoutProps) {
  const {items, clearCart} = useCartStore()
  const router = useRouter()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isMounted, setIsMounted] = useState(false)

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    city: '',
    email: '',
  })

  useEffect(() => {
    setIsMounted(true)
    if (useCartStore.getState().items.length === 0) {
      router.push('/products')
    }
  }, [router])

  if (!isMounted) return null

  // حسابات بسيطة
  const subtotal = items.reduce((acc, item) => acc + item.price * item.quantity, 0)
  const shipping = 50 // قيمة ثابتة أو 0 إذا أردت
  const total = subtotal + shipping

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          customerName: formData.name,
          phone: formData.phone,
          address: `${formData.city} - ${formData.address}`, // دمج العنوان
          email: formData.email,
          items: items,
          total: total,
          lang: lang, // نرسل اللغة لتخزينها إذا أردنا
        }),
      })

      if (res.ok) {
        clearCart()
        router.push('/success')
      } else {
        toast.error('حدث خطأ. يرجى المحاولة مرة أخرى.')
      }
    } catch (error) {
      toast.error('فشل الاتصال بالخادم.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="grid lg:grid-cols-12 gap-12 items-start">
      {/* === 1. نموذج البيانات (العمود الأكبر) === */}
      <div className="lg:col-span-7 bg-sadeem-card p-8 rounded-sm border border-white/5">
        <h2 className="text-xl font-bold text-white mb-6 border-b border-white/5 pb-4">
          {dict.checkout.details}
        </h2>

        <form id="checkout-form" onSubmit={handleSubmit} className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label className="text-sadeem-gray inline-block">{dict.checkout.form.name}</Label>
              <Input
                required
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="bg-sadeem-dark border-white/15 h-12 focus:border-white/30 text-white font-medium"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-sadeem-gray inline-block">{dict.checkout.form.phone}</Label>
              <Input
                required
                type="tel"
                className="bg-sadeem-dark border-white/15 h-12 focus:border-white/30 text-white text-end font-medium" // text-end للأرقام
                value={formData.phone}
                minLength={11}
                maxLength={11}
                pattern="01[0-9]{9}"
                onChange={(e) => setFormData({...formData, phone: e.target.value})}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label className="text-sadeem-gray inline-block">{dict.checkout.form.email}</Label>
            <Input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              className="bg-sadeem-dark border-white/15 h-12 focus:border-white/30 text-white font-medium"
            />
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="md:col-span-1 space-y-2">
              <Label className="text-sadeem-gray inline-block">{dict.checkout.form.city}</Label>
              <Input
                required
                value={formData.city}
                onChange={(e) => setFormData({...formData, city: e.target.value})}
                className="bg-sadeem-dark border-white/15 h-12 focus:border-white/30 text-white font-medium"
              />
            </div>
            <div className="md:col-span-2 space-y-2">
              <Label className="text-sadeem-gray inline-block">{dict.checkout.form.address}</Label>
              <Textarea
                required
                value={formData.address}
                onChange={(e) => setFormData({...formData, address: e.target.value})}
                className="bg-sadeem-dark border-white/15 min-h-[50px] focus:border-white/30 text-white font-medium resize-none"
              />
            </div>
          </div>
        </form>
      </div>

      {/* === 2. ملخص الطلب (العمود الجانبي) === */}
      <div className="lg:col-span-5 space-y-6">
        <div className="bg-sadeem-card p-8 rounded-sm border border-white/5 sticky top-32">
          <h2 className="text-xl font-bold text-white border-b border-white/5 pb-4">
            {dict.checkout.summary}
          </h2>

          <div className="space-y-4 pt-6 max-h-[300px] overflow-y-auto custom-scrollbar mb-6 ps-2">
            {items.map((item) => (
              <div key={`${item._id}-${item.size}-${item.color}`} className="flex gap-4">
                <div className="relative w-16 h-20 bg-gray-900 rounded-sm border border-white/5 shrink-0">
                  <Image
                    src={item.imageUrl}
                    alt={lang === 'ar' ? item.name_ar : item.name_en}
                    fill
                    className="object-cover"
                  />
                  <span className="absolute -top-2 -start-2 bg-white text-black border border-neutral-600 text-xs/1.7 w-5.5 h-5.5 flex items-center justify-center rounded-full font-bold shadow-md">
                    {item.quantity}
                  </span>
                </div>
                <div className="flex-1">
                  <h4 className="text-sm mb-2 text-white font-medium line-clamp-1">
                    {lang === 'ar' ? item.name_ar : item.name_en}
                  </h4>

                  <div
                    dir="ltr"
                    className="flex items-center gap-4 justify-end w-fit text-sadeem-gray mt-1"
                  >
                    <span className="text-sm font-semibold">{item.size}</span>

                    {item.color && (
                      <span
                        className="w-3 h-3 rounded-full border-1 border-yellow-500 ring-1 ring-offset-2 ring-offset-sadeem-dark ring-white"
                        style={{backgroundColor: item.color}}
                      />
                    )}
                  </div>
                </div>

                <div className="text-sm font-bold text-white">
                  {(item.price * item.quantity).toLocaleString()}
                </div>
              </div>
            ))}
          </div>

          <div className="space-y-3 border-t border-white/5 pt-4 text-sm">
            <div className="flex justify-between text-sadeem-gray">
              <span>{dict.checkout.totals.subtotal}</span>
              <span>
                {subtotal.toLocaleString()} {dict.checkout.totals.currency}
              </span>
            </div>
            <div className="flex justify-between text-sadeem-gray">
              <span>{dict.checkout.totals.shipping}</span>
              <span>
                {shipping > 0
                  ? `${shipping} ${dict.checkout.totals.currency}`
                  : dict.checkout.totals.free}
              </span>
            </div>
            <div className="flex justify-between text-white font-bold text-lg pt-4 border-t border-white/5">
              <span>{dict.checkout.totals.total}</span>
              <span className="text-[#FFD700]">
                {total.toLocaleString()} {dict.checkout.totals.currency}
              </span>
            </div>
          </div>

          <Button
            type="submit"
            form="checkout-form"
            disabled={isSubmitting}
            className="w-full h-14 mt-8 bg-white text-sadeem-dark hover:bg-gray-200 font-bold text-lg rounded-sm transition-transform hover:scale-[1.02]"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin ml-2" /> {dict.checkout.form.processing}
              </>
            ) : (
              dict.checkout.form.submit
            )}
          </Button>
        </div>
      </div>
    </div>
  )
}
