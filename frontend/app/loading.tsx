import {Skeleton} from '@/components/ui/skeleton'

export default function Loading() {
  return (
    <main className="min-h-screen bg-sadeem-dark pt-20">
      {/* pt-20 لترك مساحة للهيدر */}
      {/* 1. Hero Section Skeleton (شاشة كاملة) */}
      <div className="relative w-full h-[80vh] mb-16">
        <Skeleton className="w-full h-full bg-white/5 rounded-none" />

        {/* محاكاة للنص والزر في المنتصف */}
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-6 px-6">
          <Skeleton className="h-16 w-3/4 md:w-1/2 bg-white/10" /> {/* العنوان */}
          <Skeleton className="h-6 w-2/3 md:w-1/3 bg-white/10" /> {/* الوصف */}
          <Skeleton className="h-14 w-40 mt-4 bg-white/10 rounded-none" /> {/* الزر */}
        </div>
      </div>
      {/* 2. Product Grid Skeleton (شبكة المنتجات) */}
      <div className="container mx-auto px-6 pb-20">
        {/* عنوان القسم */}
        <div className="flex items-center justify-between mb-10">
          <Skeleton className="h-8 w-48 bg-white/10" />
          <Skeleton className="h-4 w-20 bg-white/5 hidden md:block" />
        </div>

        {/* الشبكة (8 عناصر لتبدو الصفحة ممتلئة) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {Array.from({length: 8}).map((_, i) => (
            <div key={i} className="space-y-4">
              {/* صورة المنتج */}
              <div className="aspect-[4/5] w-full bg-white/5 rounded-sm overflow-hidden relative">
                <Skeleton className="h-full w-full bg-transparent" />
              </div>

              {/* تفاصيل المنتج */}
              <div className="space-y-2">
                <div className="flex justify-between">
                  <Skeleton className="h-5 w-20 bg-white/10" /> {/* السعر */}
                  <Skeleton className="h-5 w-12 rounded-full bg-white/5" /> {/* التقييم */}
                </div>
                <Skeleton className="h-4 w-3/4 bg-white/5" /> {/* الاسم */}
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}
