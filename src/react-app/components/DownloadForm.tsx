import { useState } from 'react';
import { Download, Link, AlertCircle, CheckCircle, Loader2, ExternalLink } from 'lucide-react';

export default function DownloadForm() {
  const [url, setUrl] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [videoData, setVideoData] = useState<any>(null);

  const isValidTikTokUrl = (url: string) => {
    const tiktokRegex = /^https?:\/\/(www\.)?(tiktok\.com|vm\.tiktok\.com|m\.tiktok\.com)/;
    return tiktokRegex.test(url);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setVideoData(null);
    
    if (!url.trim()) {
      setError('يرجى إدخال رابط الفيديو');
      return;
    }
    
    if (!isValidTikTokUrl(url)) {
      setError('يرجى إدخال رابط TikTok صحيح');
      return;
    }

    setIsLoading(true);
    
    try {
      const response = await fetch('/api/download', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ url }),
      });
      
      const data = await response.json();
      
      if (response.ok && data.success) {
        setSuccess(`تم استخراج الفيديو بنجاح: ${data.title}`);
        setVideoData(data);
      } else {
        setError(data.error || 'حدث خطأ أثناء معالجة الرابط. يرجى المحاولة مرة أخرى.');
      }
    } catch (error) {
      setError('حدث خطأ في الاتصال. يرجى المحاولة مرة أخرى.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-2xl overflow-hidden">
      <div className="bg-gradient-to-r from-pink-500 to-purple-600 p-6 text-white text-center">
        <h2 className="text-2xl font-bold mb-2">تحميل فيديو TikTok</h2>
        <p className="text-pink-100">الصق رابط الفيديو واحصل على نسخة بدون علامة مائية</p>
      </div>
      
      <form onSubmit={handleSubmit} className="p-8 space-y-6">
        <div className="space-y-2">
          <label htmlFor="url" className="block text-gray-700 font-semibold text-lg">
            رابط فيديو TikTok
          </label>
          <div className="relative">
            <input
              id="url"
              type="url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://www.tiktok.com/@username/video/..."
              className="w-full px-4 py-4 pr-12 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:outline-none transition-colors text-lg"
              dir="ltr"
            />
            <Link className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          </div>
        </div>

        {error && (
          <div className="flex items-center gap-3 p-4 bg-red-50 border border-red-200 rounded-xl">
            <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0" />
            <p className="text-red-700">{error}</p>
          </div>
        )}

        {success && (
          <div className="flex items-center gap-3 p-4 bg-green-50 border border-green-200 rounded-xl">
            <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
            <p className="text-green-700">{success}</p>
          </div>
        )}

        {videoData && (
          <div className="p-6 bg-gradient-to-r from-green-50 to-blue-50 border border-green-200 rounded-xl">
            <div className="flex flex-col md:flex-row gap-4">
              {videoData.thumbnail && (
                <img 
                  src={videoData.thumbnail}
                  alt="Video thumbnail"
                  className="w-full md:w-32 h-32 object-cover rounded-lg"
                />
              )}
              <div className="flex-1">
                <h3 className="text-lg font-bold text-gray-800 mb-2">
                  {videoData.title}
                </h3>
                {videoData.duration && (
                  <p className="text-gray-600 mb-3">
                    المدة: {Math.floor(videoData.duration / 60)}:{(videoData.duration % 60).toString().padStart(2, '0')}
                  </p>
                )}
                <div className="flex gap-3">
                  <button
                    onClick={async () => {
                      try {
                        // Create a temporary link to download the video
                        const response = await fetch(videoData.downloadUrl);
                        const blob = await response.blob();
                        const url = window.URL.createObjectURL(blob);
                        
                        const link = document.createElement('a');
                        link.href = url;
                        link.download = `${videoData.title?.replace(/[^a-zA-Z0-9\u0600-\u06FF\s]/g, '') || 'tiktok-video'}.mp4`;
                        document.body.appendChild(link);
                        link.click();
                        document.body.removeChild(link);
                        
                        // Clean up the object URL
                        window.URL.revokeObjectURL(url);
                      } catch (error) {
                        // Fallback to direct download
                        window.open(videoData.downloadUrl, '_blank');
                      }
                    }}
                    className="flex items-center gap-2 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white font-bold py-2 px-4 rounded-lg transition-all transform hover:scale-105"
                  >
                    <Download className="w-4 h-4" />
                    تحميل الفيديو
                  </button>
                  <button
                    onClick={() => window.open(videoData.downloadUrl, '_blank')}
                    className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold py-2 px-4 rounded-lg transition-all transform hover:scale-105"
                  >
                    <ExternalLink className="w-4 h-4" />
                    مشاهدة
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-bold py-4 px-6 rounded-xl transition-all transform hover:scale-105 hover:shadow-lg disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none text-lg flex items-center justify-center gap-3"
        >
          {isLoading ? (
            <>
              <Loader2 className="w-6 h-6 animate-spin" />
              جاري التحميل...
            </>
          ) : (
            <>
              <Download className="w-6 h-6" />
              تحميل الفيديو
            </>
          )}
        </button>
      </form>
    </div>
  );
}
