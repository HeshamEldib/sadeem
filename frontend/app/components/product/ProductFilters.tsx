'use client'

import {usePathname, useRouter, useSearchParams} from 'next/navigation'
import {useState} from 'react'
import {Input} from '@/components/ui/input'
import {Label} from '@/components/ui/label'
import {Button} from '@/components/ui/button'
import {RadioGroup, RadioGroupItem} from '@/components/ui/radio-group'

export default function ProductFilters({
  dict,
  closeSheet,
  lang,
}: {
  dict: any
  closeSheet?: () => void
  lang?: string
}) {
  const direction = lang === 'ar' ? 'rtl' : 'ltr'

  const router = useRouter()
  const searchParams = useSearchParams()

  // قراءة القيم الحالية من الرابط
  const [minPrice, setMinPrice] = useState(searchParams.get('min') || '')
  const [maxPrice, setMaxPrice] = useState(searchParams.get('max') || '')
  const [sort, setSort] = useState(searchParams.get('sort') || 'newest')

  const applyFilters = () => {
    const params = new URLSearchParams(searchParams.toString())
    const pathname = usePathname()

    // تحديث السعر
    if (minPrice) params.set('min', minPrice)
    else params.delete('min')

    if (maxPrice) params.set('max', maxPrice)
    else params.delete('max')

    // تحديث الترتيب
    if (sort) params.set('sort', sort)
    else params.delete('sort')

    // تطبيق الفلتر (تحديث الرابط)
    router.push(`${pathname}?${params.toString()}`)

    // إغلاق القائمة الجانبية إذا كنا في الموبايل
    if (closeSheet) closeSheet()
  }

  return (
    <div className="space-y-8 py-4">
      {/* 1. الترتيب */}
      <div className="space-y-4">
        <h3 className="font-bold text-white text-lg">{dict.sort.label}</h3>

        <RadioGroup dir={direction} value={sort} onValueChange={setSort} className="gap-3">
          <div className="flex items-center space-x-2 rtl:space-x-reverse">
            <RadioGroupItem value="newest" id="newest" className="border-white/20 text-white" />
            <Label htmlFor="newest" className="text-sadeem-gray cursor-pointer">
              {dict.sort.newest}
            </Label>
          </div>
          <div className="flex items-center space-x-2 rtl:space-x-reverse">
            <RadioGroupItem
              value="price_asc"
              id="price_asc"
              className="border-white/20 text-white"
            />
            <Label htmlFor="price_asc" className="text-sadeem-gray cursor-pointer">
              {dict.sort.priceLow}
            </Label>
          </div>
          <div className="flex items-center space-x-2 rtl:space-x-reverse">
            <RadioGroupItem
              value="price_desc"
              id="price_desc"
              className="border-white/20 text-white"
            />
            <Label htmlFor="price_desc" className="text-sadeem-gray cursor-pointer">
              {dict.sort.priceHigh}
            </Label>
          </div>
        </RadioGroup>
      </div>

      {/* 2. السعر */}
      <div className="space-y-4">
        <h3 className="font-bold text-white text-lg">
          {dict.sort.price} ({dict.currency})
        </h3>
        <div className="flex gap-4">
          <div className="space-y-2">
            <Label className="text-xs text-gray-500">{dict.sort.from}</Label>
            <Input
              type="number"
              placeholder="0"
              value={minPrice}
              onChange={(e) => setMinPrice(e.target.value)}
              className="bg-sadeem-darker border-white/10 text-white"
            />
          </div>
          <div className="space-y-2">
            <Label className="text-xs text-gray-500">{dict.sort.to}</Label>
            <Input
              type="number"
              placeholder={dict.sort.max}
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
              className="bg-sadeem-darker border-white/10 text-white"
            />
          </div>
        </div>
      </div>

      {/* زر التطبيق */}
      <Button onClick={applyFilters} className="w-full bg-white text-sadeem-dark hover:bg-gray-200">
        {dict.filter}
      </Button>
    </div>
  )
}
