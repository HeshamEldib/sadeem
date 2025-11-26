'use client'

import {useRouter, useSearchParams} from 'next/navigation'
// import { useDebouncedCallback } from "use-debounce" // سنحتاج تثبيت هذه المكتبة لتجنب التحديث السريع جداً
// أو يمكننا استخدام setTimeout بسيط إذا لم ترد تثبيت مكتبات إضافية

export default function SearchInput({placeholder}: {placeholder: string}) {
  const searchParams = useSearchParams()
  const {replace} = useRouter()

  const handleSearch = (term: string) => {
    const params = new URLSearchParams(searchParams)
    if (term) {
      params.set('q', term)
    } else {
      params.delete('q')
    }
    replace(`/search?${params.toString()}`)
  }

  return (
    <div className="relative max-w-2xl mx-auto mb-16">
      <input
        type="text"
        placeholder={placeholder}
        defaultValue={searchParams.get('q')?.toString()}
        onChange={(e) => handleSearch(e.target.value)}
        className="w-full bg-transparent text-3xl md:text-5xl font-bold text-white placeholder:text-gray-600 border-b-2 border-gray-800 focus:border-white pb-4 focus:outline-none transition-all text-center"
        autoFocus
      />
      {/* أيقونة جمالية */}
      <div className="absolute right-0 top-0 bottom-4 flex items-center pointer-events-none opacity-50">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="32"
          height="32"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-gray-500"
        >
          <circle cx="11" cy="11" r="8"></circle>
          <path d="m21 21-4.3-4.3"></path>
        </svg>
      </div>
    </div>
  )
}
