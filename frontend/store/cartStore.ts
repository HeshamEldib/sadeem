import {create} from 'zustand'
import {persist} from 'zustand/middleware'

// تعريف شكل العنصر في السلة
export interface CartItem {
  _id: string
  name_ar: string
  name_en: string
  price: number
  quantity: number
  size: string
  color?: string
  imageUrl: string
  slug: string
}

interface CartState {
  items: CartItem[]
  isOpen: boolean
  openCart: () => void
  closeCart: () => void
  addItem: (item: CartItem) => void
  removeItem: (id: string, size: string, color?: string) => void
  updateQuantity: (id: string, size: string, color: string | undefined, quantity: number) => void
  clearCart: () => void
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,

      openCart: () => set({isOpen: true}),
      closeCart: () => set({isOpen: false}),

      addItem: (newItem) => {
        const items = get().items
        // البحث هل المنتج موجود بنفس المواصفات (المقاس واللون)
        const existingItem = items.find(
          (item) =>
            item._id === newItem._id && item.size === newItem.size && item.color === newItem.color,
        )

        if (existingItem) {
          // إذا موجود، نزيد الكمية
          set({
            items: items.map((item) =>
              item === existingItem ? {...item, quantity: item.quantity + newItem.quantity} : item,
            ),
            isOpen: true, // نفتح السلة تلقائياً لتأكيد الإضافة
          })
        } else {
          // إذا جديد، نضيفه
          set({items: [...items, newItem], isOpen: true})
        }
      },

      removeItem: (id, size, color) => {
        set({
          items: get().items.filter(
            (item) => !(item._id === id && item.size === size && item.color === color),
          ),
        })
      },

      updateQuantity: (id, size, color, quantity) => {
        set({
          items: get().items.map((item) =>
            item._id === id && item.size === size && item.color === color
              ? {...item, quantity}
              : item,
          ),
        })
      },

      clearCart: () => set({items: []}),
    }),
    {
      name: 'sadeem-cart', // اسم المفتاح في LocalStorage
    },
  ),
)
