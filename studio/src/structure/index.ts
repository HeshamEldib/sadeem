import type {StructureResolver} from 'sanity/structure'

// هذا الكود البسيط يطلب من Sanity عرض قائمة بكل أنواع المستندات الموجودة
export const structure: StructureResolver = (S) =>
  S.list()
    .title('Sadeem Content')
    .items(S.documentTypeListItems())