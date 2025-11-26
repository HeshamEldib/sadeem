import { createClient } from "next-sanity"
import { NextResponse } from "next/server"

const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET,
  apiVersion: "2024-01-01",
  token: process.env.SANITY_API_WRITE_TOKEN, // ⚠️ تأكد أنك أضفت هذا المفتاح في .env
  useCdn: false,
})

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const { customerName, phone, address, email, items, total } = body

    // التحقق من البيانات
    if (!customerName || !phone || !address || items.length === 0) {
      return NextResponse.json({ message: "البيانات ناقصة" }, { status: 400 })
    }

    // إنشاء الطلب في Sanity
    const order = await client.create({
      _type: "order",
      customerName,
      phone,
      address,
      email, // يمكنك إضافته للسكيم لاحقاً
      items: items.map((item: any) => ({
        _key: item._id + item.size, // مفتاح فريد
        productName: item.name,
        quantity: item.quantity,
        size: item.size,
        color: item.color,
        price: item.price
      })),
      totalPrice: total,
      status: "pending",
      orderDate: new Date().toISOString()
    })

    return NextResponse.json({ message: "تم استلام الطلب بنجاح", orderId: order._id }, { status: 200 })

  } catch (error) {
    console.error("Checkout Error:", error)
    return NextResponse.json({ message: "حدث خطأ أثناء حفظ الطلب" }, { status: 500 })
  }
}