import {Feather, ShieldCheck, Wind, Maximize2, Droplets, RefreshCw} from 'lucide-react'

export default function ProductFeatures({lang}: {lang: string}) {
  const isRTL = lang === 'ar'

  // البيانات (يمكنك لاحقاً وضعها في القاموس)
  const features = isRTL
    ? [
        {icon: Feather, title: 'ملمس ناعم', desc: 'قطن مصري فاخر معالج'},
        {icon: RefreshCw, title: 'ضد الانكماش', desc: 'يحافظ على مقاسه بعد الغسيل'},
        {icon: Maximize2, title: 'مرونة عالية', desc: 'خامة تمط في 4 اتجاهات'},
        {icon: Wind, title: 'تهوية مثالية', desc: 'يحافظ على حرارة الجسم'},
        {icon: ShieldCheck, title: 'ألوان ثابتة', desc: 'لا تبهت مع مرور الوقت'},
        {icon: Droplets, title: 'مقاوم للتجعد', desc: 'مظهر أنيق طوال اليوم'},
      ]
    : [
        {icon: Feather, title: 'Soft Texture', desc: 'Premium treated Egyptian cotton'},
        {icon: RefreshCw, title: 'Pre-Shrunk', desc: 'Retains fit after washing'},
        {icon: Maximize2, title: '4-Way Stretch', desc: 'Flexible fabric for movement'},
        {icon: Wind, title: 'Breathable', desc: 'Climate control fabric'},
        {icon: ShieldCheck, title: 'Color Retention', desc: 'Colors stay vibrant'},
        {icon: Droplets, title: 'Wrinkle Resistant', desc: 'Sharp look all day'},
      ]

  return (
    <div className="grid grid-cols-3 gap-6 mt-20">
      {features.map((feature, idx) => (
        <div key={idx} className="flex flex-col items-center text-center gap-2 group">
          <div className="p-3 rounded-full bg-white/5 text-sadeem-gray group-hover:text-white group-hover:bg-white/10 transition-colors duration-300">
            <feature.icon strokeWidth={1.5} className="w-6 h-6" />
          </div>
          <h4 className="text-xs font-bold text-white uppercase tracking-wider">{feature.title}</h4>
          {/* الوصف الصغير يظهر فقط في الشاشات الأكبر أو يمكن إخفاؤه للبساطة */}
          <p className="text-[10px] text-gray-500 hidden lg:block">{feature.desc}</p>
        </div>
      ))}
    </div>
  )
}
