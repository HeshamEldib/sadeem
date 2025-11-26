'use client'

import {useEffect, useState} from 'react'
import Link from 'next/link'
import Image from 'next/image'
import {Minus, Plus, Trash2, ShoppingBag, X} from 'lucide-react'
import {Sheet, SheetContent, SheetHeader, SheetTitle} from '@/components/ui/sheet'
import {Button} from '@/components/ui/button'
import {useCartStore} from '@/store/cartStore'

export default function CartSheet({lang, dict}: {lang: string; dict: any}) {
  const {items, isOpen, closeCart, updateQuantity, removeItem} = useCartStore()
  const [isMounted, setIsMounted] = useState(false)
  const direction = lang === 'ar' ? 'left' : 'right'

  // حل مشكلة Hydration (اختلاف السيرفر عن العميل)
  useEffect(() => {
    setIsMounted(true)
  }, [])

  if (!isMounted) return null

  const totalPrice = items.reduce((acc, item) => acc + item.price * item.quantity, 0)

  return (
    <Sheet open={isOpen} onOpenChange={closeCart}>
      <SheetContent
        side={direction}
        className="w-full sm:max-w-md bg-sadeem-darker border-l border-white/10 text-white flex flex-col h-full p-0"
      >
        {/* 1. رأس السلة */}
        <SheetHeader className="p-6 border-b border-white/5 flex flex-row items-center justify-between">
          <SheetTitle className="text-white font-sans text-xl flex items-center gap-2">
            <ShoppingBag className="w-5 h-5" />
            {dict.title}
            <span className="text-sadeem-gray text-base font-normal">({items.length})</span>
          </SheetTitle>
        </SheetHeader>

        {/* 2. قائمة المنتجات */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-sadeem-gray space-y-6 opacity-90">
              <ShoppingBag className="w-16 h-16 stroke-1" />
              <p className="text-lg font-light">{dict.emptyMessage}</p>
              <Button
                variant="outline"
                onClick={closeCart}
                className="border-white/10 text-white hover:bg-white hover:text-black"
              >
                {dict.button}
              </Button>
            </div>
          ) : (
            items.map((item) => (
              <div key={`${item._id}-${item.size}-${item.color}`} className="flex gap-4 group">
                {/* صورة المنتج */}
                <div className="relative w-24 aspect-[3/4] bg-gray-900 rounded-sm overflow-hidden border border-white/5 shrink-0">
                  <Image
                    src={item.imageUrl}
                    alt={lang === 'ar' ? item.name_ar : item.name_en}
                    fill
                    className="object-cover"
                  />
                </div>

                {/* تفاصيل المنتج */}
                <div className="flex-1 flex flex-col justify-between py-1">
                  <div>
                    <div className="flex justify-between items-start">
                      <h4 className="font-medium text-white text-sm line-clamp-2 leading-relaxed">
                        <Link
                          href={`/product/${item.slug}`}
                          onClick={closeCart}
                          className="hover:underline"
                        >
                          {lang === 'ar' ? item.name_ar : item.name_en}
                        </Link>
                      </h4>

                      <Button
                        variant="link"
                        size="icon"
                        onClick={() => removeItem(item._id, item.size, item.color || '')}
                        className="text-gray-500 hover:text-red-400 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>

                    <div className="text-xs text-sadeem-gray mt-2 flex flex-wrap gap-3">
                      <span className="bg-white/5 px-2 py-1 rounded">
                        {dict.size} <span className="text-yellow-500">{item.size}</span>
                      </span>
                      {item.color && (
                        <span className="flex items-center gap-1 bg-white/5 px-2 py-1 rounded">
                          <span
                            className="w-4 h-4 rounded-full border-2 border-yellow-500 ring-1 ring-offset-2 ring-offset-sadeem-dark ring-white"
                            style={{backgroundColor: item.color}}
                          />
                        </span>
                      )}
                    </div>
                  </div>

                  {/* التحكم في الكمية والسعر */}
                  <div className="flex items-end justify-between mt-3">
                    <div className="flex items-center border border-white/10 rounded-sm h-8 bg-white/5">
                      <Button
                        variant="ghost"
                        onClick={() =>
                          updateQuantity(
                            item._id,
                            item.size,
                            item.color,
                            Math.max(1, item.quantity - 1),
                          )
                        }
                        className="w-8 h-full flex items-center justify-center hover:bg-white/10 transition"
                      >
                        <Minus className="w-3 h-3" />
                      </Button>
                      <span className="w-8 text-center text-xs font-mono">{item.quantity}</span>
                      <Button
                        variant="ghost"
                        onClick={() =>
                          updateQuantity(item._id, item.size, item.color, item.quantity + 1)
                        }
                        className="w-8 h-full flex items-center justify-center hover:bg-white/10 transition"
                      >
                        <Plus className="w-3 h-3" />
                      </Button>
                    </div>

                    <div className="font-bold pb-1 text-white text-xs">
                      <span className="text-yellow-500 text-base pe-0.5">
                        {(item.price * item.quantity).toLocaleString()}
                      </span>
                      {dict.currency}
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* 3. الفوتر (المجموع والدفع) */}
        {items.length > 0 && (
          <div className="border-t border-white/10 p-6 bg-sadeem-card">
            <div className="flex justify-between text-lg font-bold text-white mb-4">
              <span>{dict.total}</span>
              <span className="text-base">
                <span className="text-yellow-500 text-xl pe-0.5">
                  {totalPrice.toLocaleString()}
                </span>
                {dict.currency}
              </span>
            </div>

            <p className="text-[10px] text-sadeem-gray mb-6">{dict.shippingNote}</p>

            <Link href="/checkout" onClick={closeCart}>
              <Button className="w-full h-14 bg-white text-sadeem-darker hover:bg-gray-200 font-bold text-lg rounded-sm tracking-wide transition-transform hover:scale-[1.01]">
                {dict.checkout}
              </Button>
            </Link>
          </div>
        )}
      </SheetContent>
    </Sheet>
  )
}
