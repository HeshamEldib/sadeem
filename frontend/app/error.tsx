'use client'

import {useEffect} from 'react'
import {Button} from '@/components/ui/button'
import {AlertTriangle, RefreshCcw, Home} from 'lucide-react'
import Link from 'next/link'

export default function Error({
  error,
  reset,
}: {
  error: Error & {digest?: string}
  reset: () => void
}) {
  useEffect(() => {
    // يمكن هنا إرسال الخطأ لخدمة تتبع مثل Sentry
    console.error(error)
  }, [error])

  return (
    <div className="min-h-screen bg-sadeem-dark flex flex-col items-center justify-center text-center px-6">
      <div className="w-16 h-16 bg-red-500/10 rounded-full flex items-center justify-center mb-8">
        <AlertTriangle className="w-8 h-8 text-red-400" />
      </div>

      <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
        Something went wrong / حدث خطأ ما
      </h2>

      <p className="text-sadeem-gray max-w-md mb-10 text-sm leading-relaxed">
        We apologize for the inconvenience. Please try again later.
        <br />
        نعتذر عن هذا الخلل غير المتوقع. يرجى المحاولة مرة أخرى.
      </p>

      <div className="flex flex-col sm:flex-row gap-4 w-full max-w-xs">
        <Button
          onClick={reset}
          variant="outline"
          className="border-white/10 text-white hover:bg-white/10 w-full gap-2 h-12"
        >
          <RefreshCcw className="w-4 h-4" />
          Try Again / حاول مرة أخرى
        </Button>

        <Button asChild className="bg-white text-sadeem-dark hover:bg-gray-200 w-full gap-2 h-12">
          <Link href="/">
            <Home className="w-4 h-4" />
            Home / الرئيسية
          </Link>
        </Button>
      </div>

      {/* كود الخطأ التقني (يظهر للمطور فقط في وضع التطوير أو كمرجع) */}
      {error.digest && (
        <p className="mt-12 text-xs text-white/20 font-mono">Error Digest: {error.digest}</p>
      )}
    </div>
  )
}
