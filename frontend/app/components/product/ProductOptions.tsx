'use client'

import {useState} from 'react'
import {Button} from '@/components/ui/button'
import {Check, Plus, Minus} from 'lucide-react'
import {cn} from '@/lib/utils'
import {useCartStore} from '@/store/cartStore'
import { Product } from '@/app/product/[slug]/page'

interface ProductOptionsProps {
  product: Product
  slug: string
  dict: any
}

export default function ProductOptions({product, slug, dict}: ProductOptionsProps) {
  const [selectedSize, setSelectedSize] = useState<string>('')
  const [selectedColor, setSelectedColor] = useState<string>('')
  const [quantity, setQuantity] = useState<number>(1)
  const [isAdding, setIsAdding] = useState(false)

  const addItem = useCartStore((state) => state.addItem)

  const handleAddToCart = () => {
    if (!selectedSize) return

    setIsAdding(true)

    // إضافة للسلة
    addItem({
      _id: product?._id,
      name_ar: product?.name_ar,
      name_en: product?.name_en,
      price: product?.price,
      imageUrl: product?.imageUrl,
      slug: slug,
      size: selectedSize,
      quantity: quantity,
      color: selectedColor,
    })

    setTimeout(() => setIsAdding(false), 500)
  }

  return (
    <div className="space-y-8 mt-3 md:mt-0">
      {/* 1. اختيار المقاس */}
      {product.sizes && product.sizes.length > 0 && (
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-sm font-medium text-white">{dict.product.sizes}</span>
            {/* <button className="text-xs text-sadeem-gray underline hover:text-white">Size Guide</button> */}
          </div>
          <div className="flex flex-wrap gap-3">
            {product.sizes.map((size) => (
              <Button
                key={size}
                onClick={() => setSelectedSize(size)}
                className={cn(
                  'w-12 h-12 flex items-center justify-center border rounded-sm transition-all text-sm font-medium',
                  selectedSize === size
                    ? 'bg-white text-black border-white'
                    : 'bg-transparent text-gray-400 border-white/20 hover:border-white',
                )}
              >
                {size}
              </Button>
            ))}
          </div>
        </div>
      )}

      {/* 2. اختيار اللون */}
      {product.colors && product.colors.length > 0 && (
        <div className="space-y-4">
          <span className="text-sm block font-medium text-white">{dict.product.colors}</span>
          <div className="flex flex-wrap gap-3">
            {product.colors.map((color) => (
              <Button
                key={color}
                onClick={() => setSelectedColor(color)}
                className={cn(
                  'w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all',
                  selectedColor === color
                    ? 'border-yellow-500 ring-2 ring-offset-2 ring-offset-sadeem-dark ring-white'
                    : 'border-yellow-500 hover:border-white/50',
                )}
                style={{backgroundColor: color}}
              >
                {/* علامة صح عند الاختيار */}
                {selectedColor === color && <Check className="w-4 h-4 text-white drop-shadow-md" />}
              </Button>
            ))}
          </div>
        </div>
      )}

      {/* 3. الكمية + زر الإضافة (بجانب بعض) */}
      <div className="flex gap-4 flex-col">
        {/* عداد الكمية */}
        <div className="flex items-center border border-white/20 rounded-sm h-14 w-32">
          <Button
            variant="ghost"
            onClick={() => setQuantity(Math.max(1, quantity - 1))}
            className="w-10 h-full flex items-center justify-center text-gray-400 hover:text-white"
          >
            <Minus className="w-4 h-4" />
          </Button>
          <div className="flex-1 text-center text-white font-bold">{quantity}</div>
          <Button
            variant="ghost"
            onClick={() => setQuantity(quantity + 1)}
            className="w-10 h-full flex items-center justify-center text-gray-400 hover:text-white"
          >
            <Plus className="w-4 h-4" />
          </Button>
        </div>

        {/* زر الإضافة */}
        <Button
          onClick={handleAddToCart}
          disabled={!selectedSize || !selectedColor || isAdding}
          className="h-15 text-lg bg-white text-sadeem-dark hover:bg-gray-200 rounded-sm font-bold"
        >
          {isAdding ? <Check className="w-6 h-6" /> : dict.product.addToCart}
        </Button>
      </div>
    </div>
  )
}
