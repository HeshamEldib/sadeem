'use client'

import {Select, SelectContent, SelectItem, SelectTrigger, SelectValue} from '@/components/ui/select'
import {SlidersHorizontal, X} from 'lucide-react'
import {Button} from '@/components/ui/button'
import {useState} from 'react'
import {usePathname, useRouter, useSearchParams} from 'next/navigation'
import {Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger} from '@/components/ui/sheet'
import ProductFilters from './ProductFilters'

interface ToolbarProps {
  count: number
  dict: any
  lang?: string
}

export default function ProductToolbar({count, dict, lang}: ToolbarProps) {
  const direction = lang === 'ar' ? 'rtl' : 'ltr'
  const directionSide = lang === 'ar' ? 'right' : 'left'

  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const [open, setOpen] = useState(false)

  // دالة سريعة للترتيب من القائمة المنسدلة
  const handleSortChange = (value: string) => {
    const params = new URLSearchParams(searchParams.toString())
    params.set('sort', value)
    router.push(`${pathname}?${params.toString()}`)
  }

  const hasFilters =
    searchParams.has('min') ||
    searchParams.has('max') ||
    (searchParams.get('sort') && searchParams.get('sort') !== 'newest')

  const clearAll = () => {
    const q = searchParams.get('q')
    if (q && pathname === '/search') {
      router.push(`${pathname}?q=${q}`)
    } else {
      router.push(pathname)
    }
  }

  return (
    <div className="flex flex-col md:flex-row justify-between items-end mb-10 gap-4 border-b border-white/20 pb-6">
      {/* 2. أدوات التحكم */}
      <div className="flex flex-wrap items-center gap-4 w-full md:w-auto">
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button
              variant="outline"
              className="bg-transparent border-white/10 text-white hover:bg-white/5 gap-2"
            >
              <SlidersHorizontal className="w-4 h-4" />
              {dict.filter}
            </Button>
          </SheetTrigger>

          <SheetContent side={directionSide} className="bg-sadeem-card border-white/10 text-white">
            <SheetHeader>
              <SheetTitle className="text-white text-start text-xl">{dict.filter}</SheetTitle>
            </SheetHeader>
            {/* مكون الفلاتر داخل القائمة الجانبية */}
            <ProductFilters dict={dict} lang={lang} closeSheet={() => setOpen(false)} />
          </SheetContent>
        </Sheet>

        {/* قائمة الترتيب */}
        <Select
          dir={direction}
          onValueChange={handleSortChange}
          defaultValue={searchParams.get('sort') || 'newest'}
        >
          <SelectTrigger className="w-[180px] bg-transparent border-white/10 text-white focus:ring-0 focus:ring-offset-0">
            <SelectValue placeholder={dict.sort.label} />
          </SelectTrigger>

          <SelectContent className="bg-sadeem-card border-white/10 text-white">
            <SelectItem value="newest">{dict.sort.newest}</SelectItem>
            <SelectItem value="price_asc">{dict.sort.priceLow}</SelectItem>
            <SelectItem value="price_desc">{dict.sort.priceHigh}</SelectItem>
          </SelectContent>
        </Select>

        {hasFilters && (
          <Button
            variant="ghost"
            onClick={clearAll}
            className="h-9 px-3 text-xs text-red-400 hover:text-red-300 hover:bg-white/5 gap-1 transition-colors"
          >
            <X className="w-3.5 h-3.5" />
            {dict.reset}
          </Button>
        )}
      </div>

      <div className="text-sadeem-gray text-xs sm:text-sm font-mono">
        {count} {dict.results}
      </div>
    </div>
  )
}
