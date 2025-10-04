import Header from '@/react-app/components/Header';
import DownloadForm from '@/react-app/components/DownloadForm';
import Features from '@/react-app/components/Features';
import HowItWorks from '@/react-app/components/HowItWorks';
import Footer from '@/react-app/components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
      <Header />
      
      <main className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
            حمل فيديوهات TikTok المفضلة لديك
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            استمتع بتحميل فيديوهات TikTok بجودة عالية وبدون علامة مائية. 
            سريع وسهل وآمن - كل ما تحتاجه في مكان واحد!
          </p>
        </div>
        
        <DownloadForm />
        
        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-4 bg-white/80 backdrop-blur-sm rounded-full px-6 py-3 shadow-lg">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-gray-700 font-medium">متاح الآن</span>
            </div>
            <div className="w-px h-4 bg-gray-300"></div>
            <span className="text-gray-600">✨ مجاني 100%</span>
            <div className="w-px h-4 bg-gray-300"></div>
            <span className="text-gray-600">🔒 آمن تماماً</span>
          </div>
        </div>
      </main>

      <Features />
      <HowItWorks />
      <Footer />
    </div>
  );
}
