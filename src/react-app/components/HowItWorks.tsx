import { Copy, Clipboard, Download } from 'lucide-react';

const steps = [
  {
    icon: Copy,
    number: '1',
    title: 'انسخ الرابط',
    description: 'انسخ رابط فيديو TikTok الذي تريد تحميله من التطبيق',
    color: 'bg-blue-500'
  },
  {
    icon: Clipboard,
    number: '2', 
    title: 'الصق الرابط',
    description: 'الصق الرابط في المربع أعلاه واضغط على زر التحميل',
    color: 'bg-purple-500'
  },
  {
    icon: Download,
    number: '3',
    title: 'حمل الفيديو',
    description: 'احصل على الفيديو بدون علامة مائية جاهز للحفظ أو المشاركة',
    color: 'bg-pink-500'
  }
];

export default function HowItWorks() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            كيف يعمل الموقع؟
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            ثلاث خطوات بسيطة للحصول على فيديوهات TikTok بدون علامة مائية
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div
                key={index}
                className="text-center group"
              >
                <div className="relative mb-8">
                  <div className={`w-20 h-20 ${step.color} rounded-full flex items-center justify-center mx-auto shadow-2xl group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="w-10 h-10 text-white" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-lg border-2 border-gray-100">
                    <span className="text-sm font-bold text-gray-700">{step.number}</span>
                  </div>
                </div>
                
                <h3 className="text-2xl font-bold text-gray-800 mb-4">
                  {step.title}
                </h3>
                <p className="text-gray-600 leading-relaxed text-lg">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-16 text-center">
          <p className="text-lg text-gray-500">
            ⚡ العملية تستغرق أقل من 30 ثانية
          </p>
        </div>
      </div>
    </section>
  );
}
