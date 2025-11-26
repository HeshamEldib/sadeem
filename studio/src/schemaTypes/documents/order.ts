import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'order',
  title: 'Order (الطلبات)',
  type: 'document',
  fields: [
    defineField({ name: 'customerName', title: 'Customer Name', type: 'string' }),
    defineField({ name: 'phone', title: 'Phone', type: 'string' }),
    defineField({ name: 'address', title: 'Address', type: 'text' }),
    defineField({ 
      name: 'items', 
      title: 'Items', 
      type: 'array',
      of: [{ 
        type: 'object',
        fields: [
          { name: 'productName', type: 'string' },
          { name: 'size', type: 'string' },
          { name: 'quantity', type: 'number' },
          { name: 'price', type: 'number' }
        ]
      }] 
    }),
    defineField({ 
      name: 'status', 
      title: 'Status', 
      type: 'string',
      options: {
        list: [
          {title: 'New', value: 'new'},
          {title: 'Processing', value: 'processing'},
          {title: 'Shipped', value: 'shipped'},
          {title: 'Delivered', value: 'delivered'},
          {title: 'Cancelled', value: 'cancelled'}
        ],
      },
      initialValue: 'new'
    }),
    defineField({
        name: 'orderDate',
        title: 'Date',
        type: 'datetime',
        initialValue: () => new Date().toISOString()
    })
  ],
})