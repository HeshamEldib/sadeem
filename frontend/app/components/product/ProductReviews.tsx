'use client' // حولناه لـ Client Component عشان التفاعل

import {useState} from 'react'
import {Star, User, Plus} from 'lucide-react'
import {format} from 'date-fns'
import {Button} from '@/components/ui/button'
import ReviewForm from './ReviewForm'

interface Review {
  _id: string
  name: string
  rating: number
  comment: string
  createdAt: string
}

// نحتاج تمرير productId للنموذج
export default function ProductReviews({
  reviews,
  lang,
  productId,
  dict,
}: {
  reviews: Review[]
  lang: string
  productId: string
  dict: any
}) {
  const [showForm, setShowForm] = useState(false)

  return (
    <section id="reviews" className="py-16 border-t border-white/5 scroll-mt-24">
      <div className="container mx-auto px-6 max-w-5xl">
        {/* الهيدر: العنوان + زر الإضافة */}
        <div className="flex items-center justify-between mb-10">
          <h2 className="text-2xl font-bold text-white font-sans tracking-wide">
            {dict.title}{' '}
            <span className="text-sadeem-gray text-lg font-normal">({reviews.length})</span>
          </h2>

          {!showForm && (
            <Button
              onClick={() => setShowForm(true)}
              variant="outline"
              className="border-white/20 duration-500 text-white hover:bg-white hover:text-black gap-2"
            >
              <Plus className="w-4 h-4" /> {dict.writeReview}
            </Button>
          )}
        </div>

        {/* نموذج الإضافة (يظهر عند الضغط) */}
        {showForm && (
          <ReviewForm productId={productId} closeForm={() => setShowForm(false)} dict={dict.form} />
        )}

        {/* قائمة المراجعات */}
        {reviews.length > 0 ? (
          <div className="grid gap-6">
            {reviews.map((review) => (
              <div key={review._id} className="bg-sadeem-card p-6 rounded-sm border border-white/5">
                {/* ... نفس كود عرض المراجعة السابق ... */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-sadeem-gray">
                      <User className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-white font-bold text-sm">{review.name}</h4>
                      <div className="flex gap-0.5 mt-1">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-3 h-3 ${i < review.rating ? 'fill-yellow-500 text-yellow-500' : 'text-gray-600'}`}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                  <span className="text-xs text-gray-500">
                    {format(new Date(review.createdAt), 'd/M/yyyy')}
                  </span>
                </div>
                <p className="text-gray-300 text-sm leading-relaxed">{review.comment}</p>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-10 border border-dashed border-white/10 rounded bg-white/5">
            <p className="text-gray-400">{dict.noReviews}</p>
          </div>
        )}
      </div>
    </section>
  )
}
