import { createClient } from "next-sanity"
import { NextResponse } from "next/server"

const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET,
  apiVersion: "2024-01-01",
  token: process.env.SANITY_API_WRITE_TOKEN, // استخدام مفتاح الكتابة
  useCdn: false,
})

export async function POST(req: Request) {
  try {
    const { _id, name, email, rating, comment } = await req.json()

    if (!_id || !name || !email || !rating) {
      return NextResponse.json({ message: "بيانات ناقصة" }, { status: 400 })
    }

    // إنشاء مستند المراجعة في Sanity
    await client.create({
      _type: "review",
      product: {
        _type: "reference",
        _ref: _id, // ربط المراجعة بالمنتج
      },
      name,
      email,
      rating: Number(rating),
      comment,
      createdAt: new Date().toISOString(),
    })

    return NextResponse.json({ message: "تم إضافة المراجعة بنجاح" }, { status: 200 })
  } catch (error) {
    console.error(error)
    return NextResponse.json({ message: "حدث خطأ أثناء الإرسال" }, { status: 500 })
  }
}