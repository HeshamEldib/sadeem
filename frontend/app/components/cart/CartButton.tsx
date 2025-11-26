'use client'

import {useEffect, useState} from 'react'
import {ShoppingBag} from 'lucide-react'
import {useCartStore} from '@/store/cartStore'
import {Button} from '@/components/ui/button'

export default function CartButton() {
  const {openCart, items} = useCartStore()
  const [isMounted, setIsMounted] = useState(false)

  // هذا الجزء لمنع خطأ Hydration (اختلاف السيرفر عن العميل)
  useEffect(() => {
    setIsMounted(true)
  }, [])

  if (!isMounted) {
    return (
      <Button
        variant="ghost"
        size="icon"
        className="p-2 hover:bg-white/10 rounded-full transition duration-200 relative"
      >
        <ShoppingBag className="size-5!" />
      </Button>
    )
  }

  return (
    <Button
      onClick={openCart}
      variant="ghost"
      size="icon"
      className="p-2 hover:bg-white/10 rounded-full transition duration-200 relative group"
      aria-label="سلة التسوق"
    >
      <ShoppingBag className="size-5! group-hover:text-gray-300 transition" />
      {items.length > 0 && (
        <span className="absolute -top-1 -right-1 bg-white text-sadeem-dark text-[10px] w-4 h-4 flex items-center justify-center rounded-full font-bold animate-in zoom-in">
          {items.length}
        </span>
      )}
    </Button>
  )
}
