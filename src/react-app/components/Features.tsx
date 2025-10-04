import { Shield, Zap, Monitor, Download, Users, Heart } from 'lucide-react';

const features = [
  {
    icon: Download,
    title: 'بدون علامة مائية',
    description: 'احصل على نسخة نقية من الفيديو بدون أي علامات مائية مزعجة',
    gradient: 'from-blue-500 to-purple-600'
  },
  {
    icon: Zap,
    title: 'سرعة فائقة',
    description: 'تحميل الفيديوهات في ثوانٍ معدودة بأفضل جودة ممكنة',
    gradient: 'from-yellow-500 to-orange-600'
  },
  {
    icon: Monitor,
    title: 'جميع الأجهزة',
    description: 'يعمل على الحاسوب والهاتف والجهاز اللوحي بكفاءة عالية',
    gradient: 'from-green-500 to-teal-600'
  },
  {
    icon: Shield,
    title: 'آمن ومحمي',
    description: 'لا نحفظ بياناتك أو روابطك - خصوصيتك مضمونة 100%',
    gradient: 'from-red-500 to-pink-600'
  },
  {
    icon: Users,
    title: 'سهل الاستخدام',
    description: 'واجهة بسيطة وسهلة يمكن لأي شخص استخدامها بسهولة',
    gradient: 'from-indigo-500 to-blue-600'
  },
  {
    icon: Heart,
    title: 'مجاني تماماً',
    description: 'استمتع بجميع الميزات مجاناً دون أي رسوم أو اشتراكات',
    gradient: 'from-pink-500 to-rose-600'
  }
];

export default function Features() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            لماذا تختار TikTok Downloader Pro؟
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            نحن نوفر أفضل تجربة لتحميل فيديوهات TikTok بجودة عالية وسرعة فائقة
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="bg-white p-8 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100"
              >
                <div className={`w-16 h-16 bg-gradient-to-r ${feature.gradient} rounded-2xl flex items-center justify-center mb-6 shadow-lg`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-4">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed text-lg">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
