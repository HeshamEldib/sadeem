import Link from 'next/link'
import {Button} from '@/components/ui/button'
import {CheckCircle} from 'lucide-react'
import {getDictionary} from '../dictionaries/common'

export default async function SuccessPage() {
  const dict = await getDictionary()

  return (
    <main className="min-h-screen bg-sadeem-dark flex items-center justify-center p-6">
      <div className="max-w-md w-full bg-sadeem-card border border-white/5 p-12 rounded-sm text-center shadow-2xl">
        <div className="w-24 h-24 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-8 animate-in zoom-in duration-500">
          <CheckCircle className="w-12 h-12 text-green-500" />
        </div>

        <h1 className="text-3xl font-bold text-white mb-4 font-sans">{dict.success.title}</h1>
        <p className="text-sadeem-gray mb-10 leading-relaxed text-lg font-light">
          {dict.success.message}
        </p>

        <Button
          asChild
          size="lg"
          className="w-full h-14 bg-white text-sadeem-dark hover:bg-gray-200 font-bold text-base rounded-sm"
        >
          <Link href="/">{dict.success.button}</Link>
        </Button>
      </div>
    </main>
  )
}
