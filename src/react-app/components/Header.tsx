import { Download, Sparkles } from 'lucide-react';

export default function Header() {
  return (
    <header className="bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 text-white shadow-2xl">
      <div className="container mx-auto px-4 py-6">
        <div className="flex items-center justify-center gap-3">
          <div className="relative">
            <Download className="w-8 h-8" />
            <Sparkles className="w-4 h-4 absolute -top-1 -right-1 text-yellow-300" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent">
            TikTok Downloader Pro
          </h1>
        </div>
        <p className="text-center mt-3 text-blue-100 text-lg">
          تحميل فيديوهات تيك توك بدون علامة مائية - سريع وآمن ومجاني
        </p>
      </div>
    </header>
  );
}
