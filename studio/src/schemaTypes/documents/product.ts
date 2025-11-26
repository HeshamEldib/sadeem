import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'product',
  title: 'Product (المنتجات)',
  type: 'document',
  fields: [
    defineField({
      name: 'name_ar',
      title: 'اسم المنتج (عربي)',
      type: 'string',
      validation: (rule) => rule.required().error('الاسم العربي مطلوب'),
    }),
    defineField({
      name: 'name_en',
      title: 'Product Name (English)',
      type: 'string',
      validation: (rule) => rule.required().error('English name is required'),
    }),

    defineField({
      name: 'slug',
      title: 'Slug (الرابط)',
      type: 'slug',
      options: {
        source: 'name_en',
        maxLength: 96,
      },
      validation: (rule) => rule.required(),
    }),

    defineField({
      name: 'price',
      title: 'Price (EGP)',
      type: 'number',
      validation: (rule) => rule.required().min(0),
    }),

    defineField({
      name: 'image',
      title: 'Main Image',
      type: 'image',
      options: {hotspot: true},
    }),
    defineField({
      name: 'hoverImage',
      title: 'Hover Image (صورة التفاعل)',
      type: 'image',
      options: {hotspot: true},
      description: 'الصورة التي تظهر عند مرور الماوس (يفضل أن تكون لقطة قريبة أو من زاوية مختلفة)',
    }),
    defineField({
      name: 'images',
      title: 'Product Gallery Images (صور المعرض)',
      type: 'array',
      of: [{ type: 'image' }],
      description: 'صور إضافية للمنتج لعرضها في معرض الصور على صفحة المنتج',
    }),

    defineField({
      name: 'sizes',
      title: 'Available Sizes',
      type: 'array',
      of: [{type: 'string'}],
      options: {
        list: [
          {title: 'Small', value: 'S'},
          {title: 'Medium', value: 'M'},
          {title: 'Large', value: 'L'},
          {title: 'X-Large', value: 'XL'},
          {title: 'XX-Large', value: 'XXL'},
        ],
      },
    }),

    defineField({
      name: 'colors',
      title: 'Available Colors',
      type: 'array',
      of: [{ type: 'string' }],
      options: {
        list: [
          { title: 'Navy (كحلي)', value: '#0B1019' },
          { title: 'Black (أسود)', value: '#000000' },
          { title: 'White (أبيض)', value: '#FFFFFF' },
          { title: 'Grey (رمادي)', value: '#808080' },
          { title: 'Beige (بيج)', value: '#F5F5DC' },
        ],
      },
    }),

    defineField({
      name: 'description_ar',
      title: 'وصف المنتج (عربي)',
      type: 'blockContent',
    }),
    defineField({
      name: 'description_en',
      title: 'Product Description (English)',
      type: 'blockContent',
    }),

    // 1. تفاصيل الخامة (لغتين)
    defineField({
      name: 'material_ar',
      title: 'تكوين الخامة (عربي)',
      type: 'string', 
      description: 'مثال: 100% قطن مصري فاخر - 380 GSM',
    }),
    defineField({
      name: 'material_en',
      title: 'Material Composition (English)',
      type: 'string',
      description: 'Ex: 100% Premium Egyptian Cotton - 380 GSM',
    }),

    // 2. تفاصيل القصّة (لغتين)
    defineField({
      name: 'fit_ar',
      title: 'القصة والمقاس (عربي)',
      type: 'string',
      description: 'مثال: قصة مريحة (Regular Fit) تناسب جميع الأجسام',
    }),
    defineField({
      name: 'fit_en',
      title: 'Fit & Style (English)',
      type: 'string',
      description: 'Ex: Regular Fit, True to size',
    }),

    // 3. تعليمات العناية (لغتين - قائمة نصوص)
    defineField({
      name: 'care_ar',
      title: 'تعليمات العناية (عربي)',
      type: 'array',
      of: [{type: 'string'}],
      description: 'أضف التعليمات سطراً بسطر (مثال: غسيل بارد، لا تستخدم مبيض)',
    }),
    defineField({
      name: 'care_en',
      title: 'Care Instructions (English)',
      type: 'array',
      of: [{type: 'string'}],
      description: 'Add instructions line by line (Ex: Machine wash cold, Do not bleach)',
    }),



  ],
  preview: {
    select: {
      title: 'name_ar',
      subtitle: 'name_en',
      media: 'image',
    },
  },
})
