import { useNavigate } from 'react-router-dom';
import { 
  Sparkles, 
  MessageSquare, 
  FileText, 
  Brain,
  Zap,
  Globe,
  Shield,
  ArrowRight
} from 'lucide-react';

function Landing() {
  const navigate = useNavigate();

  const features = [
    {
      icon: <MessageSquare className="w-8 h-8" />,
      title: 'AI Chat',
      titleAr: 'محادثة ذكية',
      description: 'Chat with multiple AI models including GPT-4.1, Claude, DeepSeek, and Llama',
      descriptionAr: 'تحدث مع نماذج ذكاء اصطناعي متعددة بما في ذلك GPT-4.1 وكلود وديب سيك ولاما'
    },
    {
      icon: <FileText className="w-8 h-8" />,
      title: 'Content Generation',
      titleAr: 'توليد المحتوى',
      description: 'Generate tweets, articles, emails, and more with AI assistance',
      descriptionAr: 'أنشئ تغريدات ومقالات وإيميلات والمزيد بمساعدة الذكاء الاصطناعي'
    },
    {
      icon: <Brain className="w-8 h-8" />,
      title: 'Multiple Models',
      titleAr: 'نماذج متعددة',
      description: 'Access to Azure OpenAI, Claude, DeepSeek-R1, and Llama models',
      descriptionAr: 'الوصول إلى نماذج Azure OpenAI وكلود وديب سيك-R1 ولاما'
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: 'Fast & Reliable',
      titleAr: 'سريع وموثوق',
      description: 'Built on Azure infrastructure for optimal performance',
      descriptionAr: 'مبني على بنية Azure للأداء الأمثل'
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: 'Bilingual Support',
      titleAr: 'دعم لغتين',
      description: 'Full support for both Arabic and English languages',
      descriptionAr: 'دعم كامل للغتين العربية والإنجليزية'
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: 'Secure & Private',
      titleAr: 'آمن وخاص',
      description: 'Enterprise-grade security with Azure AI services',
      descriptionAr: 'أمان على مستوى المؤسسات مع خدمات Azure AI'
    }
  ];

  const models = [
    { name: 'GPT-4.1', provider: 'Azure OpenAI', color: 'text-green-400' },
    { name: 'GPT-4o', provider: 'Azure OpenAI', color: 'text-blue-400' },
    { name: 'Claude Sonnet', provider: 'Anthropic via Azure', color: 'text-purple-400' },
    { name: 'DeepSeek-R1', provider: 'Azure AI', color: 'text-orange-400' },
    { name: 'Llama 4 Maverick', provider: 'Meta via Azure', color: 'text-pink-400' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-950 via-gray-900 to-gray-950 text-gray-100">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-laplace-600/20 via-transparent to-laplace-800/20"></div>
        
        <div className="relative max-w-7xl mx-auto px-6 py-20">
          <div className="text-center">
            <div className="flex items-center justify-center gap-3 mb-6">
              <Sparkles className="w-12 h-12 text-laplace-500 animate-pulse" />
              <h1 className="text-6xl font-bold bg-gradient-to-r from-laplace-400 to-laplace-600 bg-clip-text text-transparent">
                GraTech AI
              </h1>
            </div>
            
            <p className="text-2xl text-gray-300 mb-4">
              منصة الذكاء الاصطناعي المتكاملة
            </p>
            <p className="text-xl text-gray-400 mb-12">
              Complete AI Platform for Enterprise & Developers
            </p>

            <div className="flex items-center justify-center gap-4 flex-wrap">
              <button
                onClick={() => navigate('/chat')}
                className="group flex items-center gap-2 px-8 py-4 bg-laplace-600 hover:bg-laplace-700 text-white rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg shadow-laplace-600/50"
              >
                <MessageSquare className="w-5 h-5" />
                <span className="font-semibold">ابدأ المحادثة / Start Chat</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              
              <button
                onClick={() => navigate('/generate')}
                className="group flex items-center gap-2 px-8 py-4 bg-gray-800 hover:bg-gray-700 text-white rounded-lg transition-all duration-300 transform hover:scale-105"
              >
                <FileText className="w-5 h-5" />
                <span className="font-semibold">توليد محتوى / Generate Content</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20">
            <div className="text-center p-6 bg-gray-800/50 rounded-lg backdrop-blur-sm">
              <div className="text-3xl font-bold text-laplace-400 mb-2">5+</div>
              <div className="text-sm text-gray-400">AI Models</div>
              <div className="text-sm text-gray-500">نماذج ذكاء اصطناعي</div>
            </div>
            <div className="text-center p-6 bg-gray-800/50 rounded-lg backdrop-blur-sm">
              <div className="text-3xl font-bold text-laplace-400 mb-2">4</div>
              <div className="text-sm text-gray-400">Azure Regions</div>
              <div className="text-sm text-gray-500">مناطق Azure</div>
            </div>
            <div className="text-center p-6 bg-gray-800/50 rounded-lg backdrop-blur-sm">
              <div className="text-3xl font-bold text-laplace-400 mb-2">∞</div>
              <div className="text-sm text-gray-400">Possibilities</div>
              <div className="text-sm text-gray-500">إمكانيات لا محدودة</div>
            </div>
            <div className="text-center p-6 bg-gray-800/50 rounded-lg backdrop-blur-sm">
              <div className="text-3xl font-bold text-laplace-400 mb-2">24/7</div>
              <div className="text-sm text-gray-400">Available</div>
              <div className="text-sm text-gray-500">متاح دائماً</div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">
            المميزات / Features
          </h2>
          <p className="text-gray-400 text-lg">
            Everything you need for AI-powered productivity
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group p-6 bg-gray-800/50 hover:bg-gray-800 rounded-xl transition-all duration-300 border border-gray-700 hover:border-laplace-500 transform hover:scale-105"
            >
              <div className="text-laplace-500 mb-4 group-hover:scale-110 transition-transform">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <h4 className="text-lg text-gray-400 mb-3">{feature.titleAr}</h4>
              <p className="text-gray-400 text-sm mb-2">{feature.description}</p>
              <p className="text-gray-500 text-sm">{feature.descriptionAr}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Models Section */}
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">
            النماذج المتاحة / Available Models
          </h2>
          <p className="text-gray-400 text-lg">
            Powered by Azure AI Services
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {models.map((model, index) => (
            <div
              key={index}
              className="p-6 bg-gradient-to-br from-gray-800 to-gray-900 rounded-lg border border-gray-700 hover:border-laplace-500 transition-all duration-300"
            >
              <div className={`text-2xl font-bold ${model.color} mb-2`}>
                {model.name}
              </div>
              <div className="text-sm text-gray-400">{model.provider}</div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="bg-gradient-to-r from-laplace-600/20 to-laplace-800/20 rounded-2xl p-12 text-center border border-laplace-500/30">
          <h2 className="text-4xl font-bold mb-4">
            جاهز للبدء؟
          </h2>
          <h3 className="text-3xl font-bold text-gray-300 mb-6">
            Ready to Get Started?
          </h3>
          <p className="text-xl text-gray-400 mb-8">
            Experience the power of multiple AI models in one platform
          </p>
          <button
            onClick={() => navigate('/chat')}
            className="group inline-flex items-center gap-2 px-10 py-5 bg-laplace-600 hover:bg-laplace-700 text-white text-lg font-semibold rounded-lg transition-all duration-300 transform hover:scale-105 shadow-2xl shadow-laplace-600/50"
          >
            <Sparkles className="w-6 h-6" />
            <span>ابدأ الآن / Start Now</span>
            <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>

      {/* Footer */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-2">
              <Sparkles className="w-6 h-6 text-laplace-500" />
              <span className="font-semibold">GraTech AI Platform</span>
            </div>
            <div className="text-sm text-gray-500">
              © 2025 GraTech. All rights reserved.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Landing;
