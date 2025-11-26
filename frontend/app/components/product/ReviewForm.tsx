'use client'

import {useState} from 'react'
import {Button} from '@/components/ui/button'
import {Input} from '@/components/ui/input'
import {Textarea} from '@/components/ui/textarea'
import {Star} from 'lucide-react'
import {toast} from 'sonner'
import {useRouter} from 'next/navigation'

export default function ReviewForm({
  productId,
  closeForm,
  dict,
}: {
  productId: string
  closeForm: () => void
  dict: any
}) {
  const [rating, setRating] = useState(0)
  const [hover, setHover] = useState(0)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [comment, setComment] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (rating === 0) {
      toast.error(dict.errorRating)
      return
    }

    setIsSubmitting(true)

    try {
      const res = await fetch('/api/reviews', {
        method: 'POST',
        body: JSON.stringify({_id: productId, name, email, rating, comment}),
      })

      if (res.ok) {
        toast.success(dict.success)
        setName('')
        setEmail('')
        setComment('')
        setRating(0)
        router.refresh() // تحديث الصفحة لرؤية المراجعة الجديدة
        closeForm()
      } else {
        toast.error(dict.error)
      }
    } catch (error) {
      toast.error(dict.connectionError)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="bg-sadeem-card p-6 rounded-sm border border-white/10 mb-8 animate-in slide-in-from-top-2">
      <h3 className="text-white font-bold mb-4">{dict.title}</h3>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* النجوم التفاعلية */}
        <div className="flex gap-1">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              type="button"
              className="focus:outline-none cursor-pointer transition-transform hover:scale-110"
              onClick={() => setRating(star)}
              onMouseEnter={() => setHover(star)}
              onMouseLeave={() => setHover(0)}
            >
              <Star
                className={`w-6 h-6 transition-colors ${star <= (hover || rating) ? 'fill-yellow-500 text-yellow-500' : 'text-gray-600'}`}
              />
            </button>
          ))}
        </div>

        <Input
          placeholder={dict.name}
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          className="bg-sadeem-dark border-white/12 text-white h-fit pt-1.5 pb-2.5"
        />

        <Input
          type="email"
          placeholder={dict.email}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="bg-sadeem-dark border-white/12 text-white h-fit pt-1.5 pb-2.5"
        />

        <Textarea
          placeholder={dict.comment}
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          required
          className="bg-sadeem-dark border-white/12 text-white min-h-[100px]"
        />

        <div className="flex gap-3">
          <Button
            type="submit"
            disabled={isSubmitting}
            className="bg-white text-black hover:bg-gray-200"
          >
            {isSubmitting ? dict.sending : dict.submit}
          </Button>
          <Button
            type="button"
            variant="ghost"
            onClick={closeForm}
            className="text-gray-400 hover:text-white"
          >
            {dict.cancel}
          </Button>
        </div>
      </form>
    </div>
  )
}
