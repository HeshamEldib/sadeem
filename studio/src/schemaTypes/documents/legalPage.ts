import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'legalPage',
  title: 'Legal Pages (الصفحات القانونية)',
  type: 'document',
  fields: [
    defineField({
      name: 'title_ar',
      title: 'العنوان (عربي)',
      type: 'string',
    }),
    defineField({
      name: 'title_en',
      title: 'Title (English)',
      type: 'string',
    }),
    defineField({
      name: 'slug',
      title: 'Slug (الرابط)',
      type: 'slug',
      description: 'مثلاً: privacy-policy أو terms',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'content_ar',
      title: 'المحتوى (عربي)',
      type: 'blockContent', // نستخدم المحرر الغني
    }),
    defineField({
      name: 'content_en',
      title: 'Content (English)',
      type: 'blockContent',
    }),
    defineField({
      name: 'lastUpdated',
      title: 'Last Updated Date',
      type: 'date',
    }),
  ],
})