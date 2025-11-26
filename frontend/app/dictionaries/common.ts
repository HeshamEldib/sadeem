import {cookies} from 'next/headers'

// النصوص (كما هي)
const ar = {
  header: {
    home: 'الرئيسية',
    products: 'المنتجات',
    search: {button: 'بحث', placeholder: 'ابحث عن منتج...'},
    cart: 'سلة التسوق',
    language: 'تغيير اللغة',
  },

  home: {
    title: 'سديم',
    subtitle: 'Quiet Luxury',
    newArrivals: 'تسوق الإصدارات الجديدة',
    bestSellers: 'تسوق الأكثر مبيعاً',
    viewAll: 'عرض الكل',

    hero: [
      {
        id: 2,
        image: '/images/hero-7.png',
        headline: 'الأناقة في أبسط صورها',
        subheadline: 'خامات قطنية فاخرة، وتصاميم تتحدث عنك.',
        cta: 'تسوق المجموعة',
      },
      {
        id: 1,
        image: '/images/hero-1.png',
        headline: 'حضور قوي، وثقة هادئة',
        subheadline: 'تصاميم عصرية تناسب إيقاع حياتك وتطلعاتك.',
        cta: 'اكتشف المزيد',
      },

      {
        id: 3,
        image: '/images/hero-8.png', // صورة السلويت
        headline: 'الغموض هو عنوان الجاذبية',
        subheadline: 'لمسات فنية تمنحك طابعاً فريداً لا يشبه غيرك.',
        cta: 'كن متميزاً',
      },
    ],

    about: {
      title: 'فلسفة سديم',
      description:
        'نؤمن بأن الأناقة الحقيقية لا تحتاج إلى الصراخ. نحن نصمم للرجل الذي يثق بنفسه، ويقدر الجودة الصامتة، والتفاصيل التي لا يلاحظها إلا الخبراء.',
      button: 'اقرأ قصتنا',
    },
  },

  product: {
    currency: 'ج.م',
    addToCart: 'أضف إلى السلة',
    description: 'الوصف',
    sizes: 'المقاسات',
    colors: 'الألوان',
    bestSeller: 'الأكثر مبيعاً',
    new: 'جديد',
    rating: 'تقييم',
    sectionTitles: {
      description: {title: 'الوصف', default: 'لا يوجد وصف متاح لهذا المنتج.'},
      material: {title: 'الخامة والتصنيع', default: 'قطن مصري فاخر 100%.'},
      fit: {title: 'القصّة والمقاس', default: 'تناسب جميع الأجسام.'},
      care: {title: 'تعليمات العناية', default: 'تعليمات العناية غير متوفرة.'},
    },
    related: 'قد يعجبك أيضاً',
    reviews: {
      title: 'المراجعات والتقييمات',
      writeReview: 'اكتب مراجعتك',
      noReviews: 'لا توجد مراجعات بعد. كن أول من يكتب مراجعة!',
      form: {
        title: 'أضف تقييمك',
        name: 'اسمك',
        email: 'بريدك الإلكتروني',
        comment: 'اكتب تجربتك مع المنتج...',
        submit: 'نشر المراجعة',
        sending: 'جاري الإرسال...',
        cancel: 'إلغاء',
        errorRating: 'يرجى تحديد التقييم',
        success: 'شكراً! تم استلام مراجعتك.',
        error: 'حدث خطأ، حاول مرة أخرى.',
        connectionError: 'فشل الاتصال.',
      },
    },
  },

  productsPage: {
    title: 'المجموعة الكاملة',
    description: 'اكتشف أحدث إصدارات سديم. تصاميم حصرية وخامات لا تضاهى.',
    sort: {
      label: 'ترتيب حسب',
      newest: 'الأحدث',
      priceLow: 'السعر: الأقل أولاً',
      priceHigh: 'السعر: الأعلى أولاً',
      price: 'السعر',
      from: 'من',
      to: 'الى',
      min: 'الأقل',
      max: 'الأعلى',
    },
    filter: 'تصفية',
    reset: 'إعادة تعيين',
    results: 'منتجات',
    currency: 'ج.م',
  },

  search: {
    placeholder: 'ابحث عن منتج...',
    button: 'بحث',
    resultsFor: 'نتائج البحث عن:',
    noResults: 'لا توجد منتجات تطابق بحثك.',
  },

  aboutPage: {
    title: 'عن سديم',
    subtitle: 'حيث تلتقي الفخامة بالهدوء.',
    storyTitle: 'البداية',
    storyText:
      'بدأت سديم بفكرة بسيطة: لماذا يجب أن تكون الأناقة صاخبة؟ في عالم مليء بالضجيج، أردنا خلق مساحة للهدوء. نؤمن أن الملابس ليست مجرد قماش، بل هي تعبير عن الثقة الصامتة.',
    valuesTitle: 'مبادئنا',
    values: [
      {
        title: 'الجودة أولاً',
        desc: 'لا نتنازل أبداً عن جودة الخامات. نختار أفضل أنواع القطن لضمان راحة تدوم.',
      },
      {
        title: 'التصميم الخالد',
        desc: 'نبتعد عن الصيحات السريعة (Trends). نصمم قطعاً تظل أنيقة لسنوات.',
      },
      {
        title: 'التفاصيل الدقيقة',
        desc: 'الجمال يكمن في التفاصيل التي لا يراها الجميع، لكن يشعر بها من يرتديها.',
      },
    ],
  },

  contactPage: {
    title: 'تواصل معنا',
    subtitle: 'نحن هنا للمساعدة. سواء كان لديك سؤال عن منتج، أو استفسار عن طلبك، فريقنا جاهز للرد.',
    email: 'البريد الإلكتروني',
    socials: 'تابعنا على',
    form: {
      name: 'الاسم',
      email: 'البريد الإلكتروني',
      message: 'كيف يمكننا مساعدتك؟',
      submit: 'إرسال الرسالة',
    },
  },

  card: {
    title: 'حقيبة التسوق',
    emptyMessage: 'حقيبتك فارغة حالياً.',
    button: 'تصفح المجموعة',
    size: 'المقاس: ',
    currency: 'ج.م',
    total: 'المجموع الفرعي',
    shippingNote: 'يتم حساب تكاليف الشحن والضرائب في مرحلة الدفع.',
    checkout: 'إتمام الطلب',
  },

  checkout: {
    title: 'إتمام الطلب',
    details: 'بيانات الشحن',
    summary: 'ملخص الطلب',
    form: {
      name: 'الاسم بالكامل',
      phone: 'رقم الهاتف',
      email: 'البريد الإلكتروني (اختياري)',
      address: 'العنوان بالتفصيل',
      city: 'المدينة / المحافظة',
      submit: 'تأكيد الطلب (دفع عند الاستلام)',
      processing: 'جاري المعالجة...',
    },
    totals: {
      subtotal: 'المجموع الفرعي',
      shipping: 'مصاريف الشحن',
      total: 'الإجمالي',
      currency: 'ج.م',
      free: 'مجاني',
    },
  },

  success: {
    title: 'تم استلام طلبك بنجاح!',
    message:
      'شكراً لثقتك في سديم. سنقوم بمراجعة طلبك وتجهيزه فوراً. سيتم التواصل معك قريباً لتأكيد موعد التوصيل.',
    button: 'العودة للرئيسية',
  },

  footer: {
    slogan: 'فخامة هادئة. أناقة بلا مجهود.',
    rights: 'جميع الحقوق محفوظة.',
    links: {
      home: 'الرئيسية',
      products: 'المنتجات',
      about: 'قصتنا',
      contact: 'تواصل معنا',
    },
    social: 'تابعنا على',
  },

  legal: {
    sidebar: {
      title: 'مركز المساعدة',
      privacy: 'سياسة الخصوصية',
      terms: 'الشروط والأحكام',
      returns: 'سياسة الاسترجاع',
    },
    notFound: 'الصفحة غير موجودة',
    lastUpdated: 'آخر تحديث:',
  },

  errors: {
    notFound: {
      code: '404',
      title: 'الصفحة مفقودة',
      desc: 'يبدو أن الصفحة التي تبحث عنها قد اختفت في السديم، أو أن الرابط غير صحيح.',
      button: 'العودة للرئيسية',
    },
    serverError: {
      title: 'حدث خطأ غير متوقع',
      desc: 'نعتذر عن هذا الخلل. فريقنا يعمل على إصلاحه.',
      retry: 'حاول مرة أخرى',
      home: 'الرئيسية',
    },
  },
}

const en = {
  header: {
    home: 'Home',
    products: 'Products',
    search: {button: 'Search', placeholder: 'Search for products...'},
    cart: 'Cart',
    language: 'Change Language',
  },

  home: {
    title: 'SADEEM',
    subtitle: 'Quiet Luxury',
    newArrivals: 'Shop New Releases',
    bestSellers: 'Shop Best Sellers',
    viewAll: 'View All',

    hero: [
      {
        id: 2,
        image: '/images/hero-7.png',
        headline: 'Elegance in Simplicity',
        subheadline: 'Premium cotton fabrics, designs that speak for you.',
        cta: 'Shop Collection',
      },
      {
        id: 1,
        image: '/images/hero-1.png',
        headline: 'Bold Presence, Quiet Confidence',
        subheadline: 'Modern designs that match your rhythm and ambitions.',
        cta: 'Discover More',
      },

      {
        id: 3,
        image: '/images/hero-8.png',
        headline: 'Mystery is the Essence of Allure',
        subheadline: 'Artistic touches giving you a unique character.',
        cta: 'Be Unique',
      },
    ],

    about: {
      title: 'Our Philosophy',
      description:
        "We believe true elegance doesn't need to shout. We design for the man who is confident, appreciates silent quality, and details noticed only by connoisseurs.",
      button: 'Read Our Story',
    },
  },

  product: {
    currency: 'EGP',
    addToCart: 'Add to Cart',
    description: 'Description',
    sizes: 'Sizes',
    colors: 'Colors',
    bestSeller: 'Best Seller',
    new: 'New',
    rating: 'Reviews',
    sectionTitles: {
      description: {title: 'Description', default: 'No description available for this product.'},
      material: {title: 'Materials & Craft', default: '100% Premium Egyptian Cotton.'},
      fit: {title: 'Fit & Style', default: 'Regular fit, true to size.'},
      care: {title: 'Care Instructions', default: 'Care instructions not available.'},
    },
    related: 'You May Also Like',
    reviews: {
      title: 'Reviews & Ratings',
      writeReview: 'Write Your Review',
      noReviews: 'No reviews yet. Be the first to write a review!',
      form: {
        title: 'Add Your Review',
        name: 'Your Name',
        email: 'Your Email',
        comment: 'Share your experience with the product...',
        submit: 'Submit Review',
        sending: 'Sending...',
        cancel: 'Cancel',
        errorRating: 'Please select a rating',
        success: 'Thank you! Your review has been received.',
        error: 'An error occurred, please try again.',
        connectionError: 'Connection failed.',
      },
    },
  },

  productsPage: {
    title: 'The Collection',
    description: "Discover Sadeem's latest releases. Exclusive designs and unmatched materials.",
    sort: {
      label: 'Sort By',
      newest: 'Newest',
      priceLow: 'Price: Low to High',
      priceHigh: 'Price: High to Low',
      price: 'Price',
      from: 'From',
      to: 'To',
      min: 'Min',
      max: 'Max',
    },
    filter: 'Filter',
    reset: 'Reset',
    results: 'products',
    currency: 'EGP',
  },

  search: {
    placeholder: 'Search for products...',
    button: 'Search',
    resultsFor: 'Search results for:',
    noResults: 'No products found.',
  },

  aboutPage: {
    title: 'About Sadeem',
    subtitle: 'Where luxury meets serenity.',
    storyTitle: 'The Beginning',
    storyText:
      'Sadeem started with a simple idea: Why must elegance be loud? In a noisy world, we wanted to create a space for quietness. We believe clothing is not just fabric, but an expression of silent confidence.',
    valuesTitle: 'Our Values',
    values: [
      {
        title: 'Quality First',
        desc: 'We never compromise on materials. We choose the finest cotton to ensure lasting comfort.',
      },
      {
        title: 'Timeless Design',
        desc: 'We avoid fast trends. We design pieces that remain stylish for years.',
      },
      {
        title: 'Subtle Details',
        desc: 'Beauty lies in the details that not everyone sees, but the wearer feels.',
      },
    ],
  },

  contactPage: {
    title: 'Contact Us',
    subtitle:
      'We are here to help. Whether you have a question about a product or an inquiry about your order, our team is ready.',
    email: 'Email',
    socials: 'Follow Us',
    form: {
      name: 'Name',
      email: 'Email',
      message: 'How can we help?',
      submit: 'Send Message',
    },
  },

  card: {
    title: 'Shopping Bag',
    emptyMessage: 'Your bag is currently empty.',
    button: 'Browse Collection',
    size: 'Size: ',
    currency: 'EGP',
    total: 'Subtotal',
    shippingNote: 'Shipping and taxes calculated at checkout.',
    checkout: 'CONTINUE TO CHECKOUT',
  },

  checkout: {
    title: 'Checkout',
    details: 'Shipping Details',
    summary: 'Order Summary',
    form: {
      name: 'Full Name',
      phone: 'Phone Number',
      email: 'Email Address (Optional)',
      address: 'Detailed Address',
      city: 'City / Governorates',
      submit: 'Place Order (Cash on Delivery)',
      processing: 'Processing...',
    },
    totals: {
      subtotal: 'Subtotal',
      shipping: 'Shipping',
      total: 'Total',
      currency: 'EGP',
      free: 'Free',
    },
  },

  success: {
    title: 'Order Placed Successfully!',
    message:
      'Thank you for choosing Sadeem. We are reviewing your order. You will be contacted shortly to confirm delivery.',
    button: 'Back to Home',
  },

  footer: {
    slogan: 'Quiet Luxury. Effortless Elegance.',
    rights: 'All rights reserved.',
    links: {
      home: 'Home',
      products: 'Products',
      about: 'Our Story',
      contact: 'Contact Us',
    },
    social: 'Follow Us',
  },

  legal: {
    sidebar: {
      title: 'Help Center',
      privacy: 'Privacy Policy',
      terms: 'Terms & Conditions',
      returns: 'Returns Policy',
    },
    notFound: 'Page Not Found',
    lastUpdated: 'Last Updated:',
  },

  errors: {
    notFound: {
      code: '404',
      title: 'Page Not Found',
      desc: 'The page you are looking for seems to have vanished into the nebula.',
      button: 'Return Home',
    },
    serverError: {
      title: 'Something went wrong',
      desc: 'We apologize for the inconvenience. Our team is looking into it.',
      retry: 'Try Again',
      home: 'Back Home',
    },
  },
}

// الدالة الذكية الجديدة
export const getDictionary = async () => {
  const cookieStore = await cookies()
  const lang = cookieStore.get('NEXT_LOCALE')?.value || 'ar'
  return lang === 'en' ? en : ar
}
