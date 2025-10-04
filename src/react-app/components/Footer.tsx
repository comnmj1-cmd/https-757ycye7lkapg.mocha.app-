import { Download, Heart, Mail, Globe } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div className="text-center md:text-right">
            <div className="flex items-center justify-center md:justify-start gap-2 mb-4">
              <Download className="w-6 h-6 text-purple-400" />
              <h3 className="text-xl font-bold">TikTok Downloader Pro</h3>
            </div>
            <p className="text-gray-400 leading-relaxed">
              أفضل موقع لتحميل فيديوهات TikTok بدون علامة مائية. 
              سريع وآمن ومجاني للجميع.
            </p>
          </div>

          <div className="text-center">
            <h4 className="text-lg font-semibold mb-4 text-purple-400">الميزات</h4>
            <ul className="space-y-2 text-gray-400">
              <li>تحميل بدون علامة مائية</li>
              <li>سرعة عالية في التحميل</li>
              <li>يعمل على جميع الأجهزة</li>
              <li>آمن وموثوق</li>
              <li>مجاني بالكامل</li>
            </ul>
          </div>

          <div className="text-center md:text-left">
            <h4 className="text-lg font-semibold mb-4 text-purple-400">تواصل معنا</h4>
            <div className="space-y-3">
              <div className="flex items-center justify-center md:justify-start gap-2">
                <Mail className="w-4 h-4 text-purple-400" />
                <span className="text-gray-400">support@tiktok-downloader.pro</span>
              </div>
              <div className="flex items-center justify-center md:justify-start gap-2">
                <Globe className="w-4 h-4 text-purple-400" />
                <span className="text-gray-400">www.tiktok-downloader-pro.com</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-center md:text-right">
              © 2024 TikTok Downloader Pro. جميع الحقوق محفوظة.
            </p>
            <div className="flex items-center gap-2 text-gray-400">
              <span>صنع بـ</span>
              <Heart className="w-4 h-4 text-red-500" />
              <span>من أجل مجتمع TikTok</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
