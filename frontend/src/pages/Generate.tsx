import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowLeft,
  FileText,
  Mail,
  Code,
  Twitter,
  Sparkles,
  Brain,
  Loader2,
  Copy,
  Check
} from 'lucide-react';
import axios from 'axios';

const CONTENT_TYPES = [
  { 
    id: 'tweet', 
    name: 'Tweet / تغريدة', 
    icon: <Twitter className="w-6 h-6" />,
    placeholder: 'اكتب موضوع التغريدة... / Enter tweet topic...',
    description: 'Generate engaging tweets (max 280 characters)'
  },
  { 
    id: 'article', 
    name: 'Article / مقالة', 
    icon: <FileText className="w-6 h-6" />,
    placeholder: 'اكتب موضوع المقالة... / Enter article topic...',
    description: 'Generate comprehensive articles'
  },
  { 
    id: 'email', 
    name: 'Email / إيميل', 
    icon: <Mail className="w-6 h-6" />,
    placeholder: 'اكتب موضوع الإيميل... / Enter email topic...',
    description: 'Generate professional emails'
  },
  { 
    id: 'code', 
    name: 'Code / كود', 
    icon: <Code className="w-6 h-6" />,
    placeholder: 'اشرح الكود المطلوب... / Describe the code needed...',
    description: 'Generate clean, documented code'
  },
  { 
    id: 'summary', 
    name: 'Summary / ملخص', 
    icon: <FileText className="w-6 h-6" />,
    placeholder: 'الصق النص للتلخيص... / Paste text to summarize...',
    description: 'Summarize long texts'
  }
];

const AI_MODELS = [
  { id: 'gpt-4.1', name: 'GPT-4.1' },
  { id: 'gpt-4.1-mini', name: 'GPT-4.1 Mini' },
  { id: 'gpt-4o', name: 'GPT-4o' },
  { id: 'claude-sonnet-4-5', name: 'Claude Sonnet 4.5' },
];

function Generate() {
  const navigate = useNavigate();
  const [selectedType, setSelectedType] = useState('tweet');
  const [selectedModel, setSelectedModel] = useState('gpt-4o');
  const [prompt, setPrompt] = useState('');
  const [generatedContent, setGeneratedContent] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [copied, setCopied] = useState(false);

  const currentType = CONTENT_TYPES.find(t => t.id === selectedType);

  const handleGenerate = async () => {
    if (!prompt.trim()) return;

    setIsGenerating(true);
    setGeneratedContent('');

    try {
      const response = await axios.post('/api/v1/generate', {
        type: selectedType,
        prompt: prompt,
        model: selectedModel
      });

      setGeneratedContent(response.data.content || 'No content generated');
    } catch (error) {
      console.error('Error generating content:', error);
      setGeneratedContent('❌ Error generating content. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(generatedContent);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error('Failed to copy:', error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100">
      {/* Header */}
      <div className="border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={() => navigate('/')}
                className="p-2 hover:bg-gray-800 rounded-lg transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <div className="flex items-center gap-2">
                <Sparkles className="w-6 h-6 text-laplace-500" />
                <h1 className="text-xl font-bold">Content Generator</h1>
                <span className="text-gray-400">مولد المحتوى</span>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <Brain className="w-5 h-5 text-laplace-500" />
              <select
                value={selectedModel}
                onChange={(e) => setSelectedModel(e.target.value)}
                className="px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-laplace-500"
              >
                {AI_MODELS.map(model => (
                  <option key={model.id} value={model.id}>
                    {model.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left Panel - Input */}
          <div className="space-y-6">
            <div>
              <h2 className="text-lg font-semibold mb-4">
                Select Content Type / اختر نوع المحتوى
              </h2>
              <div className="grid grid-cols-2 gap-3">
                {CONTENT_TYPES.map(type => (
                  <button
                    key={type.id}
                    onClick={() => setSelectedType(type.id)}
                    className={`p-4 rounded-lg border transition-all ${
                      selectedType === type.id
                        ? 'bg-laplace-600/20 border-laplace-500 text-laplace-400'
                        : 'bg-gray-800/50 border-gray-700 hover:border-gray-600'
                    }`}
                  >
                    <div className="flex items-center gap-3 mb-2">
                      {type.icon}
                      <span className="font-semibold text-sm">{type.name}</span>
                    </div>
                    <p className="text-xs text-gray-400">{type.description}</p>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">
                Your Prompt / المطلوب
              </label>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder={currentType?.placeholder}
                className="w-full h-64 px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg focus:outline-none focus:border-laplace-500 resize-none"
              />
            </div>

            <button
              onClick={handleGenerate}
              disabled={!prompt.trim() || isGenerating}
              className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-laplace-600 hover:bg-laplace-700 disabled:bg-gray-800 disabled:cursor-not-allowed rounded-lg transition-all font-semibold"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Generating... / جاري التوليد</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  <span>Generate / توليد</span>
                </>
              )}
            </button>
          </div>

          {/* Right Panel - Output */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold">
                Generated Content / المحتوى المولد
              </h2>
              {generatedContent && (
                <button
                  onClick={handleCopy}
                  className="flex items-center gap-2 px-4 py-2 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors text-sm"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-green-400" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              )}
            </div>

            <div className="bg-gray-900 border border-gray-700 rounded-lg p-6 min-h-[400px]">
              {isGenerating ? (
                <div className="flex flex-col items-center justify-center h-full space-y-4">
                  <Loader2 className="w-12 h-12 text-laplace-500 animate-spin" />
                  <p className="text-gray-400">Generating your content...</p>
                  <p className="text-gray-500 text-sm">جاري توليد المحتوى...</p>
                </div>
              ) : generatedContent ? (
                <div className="whitespace-pre-wrap text-gray-100">
                  {generatedContent}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center h-full text-center space-y-3">
                  <FileText className="w-16 h-16 text-gray-600" />
                  <p className="text-gray-400">Your generated content will appear here</p>
                  <p className="text-gray-500 text-sm">سيظهر المحتوى المولد هنا</p>
                </div>
              )}
            </div>

            {/* Examples */}
            {!generatedContent && !isGenerating && (
              <div className="bg-gray-900/50 border border-gray-800 rounded-lg p-4">
                <h3 className="text-sm font-semibold mb-2 text-gray-400">
                  💡 Example Prompts / أمثلة:
                </h3>
                <ul className="space-y-2 text-sm text-gray-500">
                  {selectedType === 'tweet' && (
                    <>
                      <li>• "Write a tweet about AI trends in 2025"</li>
                      <li>• "اكتب تغريدة عن فوائد الذكاء الاصطناعي"</li>
                    </>
                  )}
                  {selectedType === 'article' && (
                    <>
                      <li>• "Write an article about cloud computing"</li>
                      <li>• "اكتب مقالة عن أهمية الحوسبة السحابية"</li>
                    </>
                  )}
                  {selectedType === 'email' && (
                    <>
                      <li>• "Write a professional introduction email"</li>
                      <li>• "اكتب إيميل احترافي للتعريف بالشركة"</li>
                    </>
                  )}
                  {selectedType === 'code' && (
                    <>
                      <li>• "Write a Python function to sort a list"</li>
                      <li>• "اكتب كود JavaScript لإنشاء قائمة مهام"</li>
                    </>
                  )}
                </ul>
              </div>
            )}
          </div>
        </div>

        {/* Tips Section */}
        <div className="mt-12 grid md:grid-cols-3 gap-6">
          <div className="p-6 bg-gray-900/50 border border-gray-800 rounded-lg">
            <div className="text-laplace-500 font-semibold mb-2">✨ Be Specific</div>
            <p className="text-sm text-gray-400">
              The more detailed your prompt, the better the results. Include context and requirements.
            </p>
          </div>
          <div className="p-6 bg-gray-900/50 border border-gray-800 rounded-lg">
            <div className="text-laplace-500 font-semibold mb-2">🎯 Choose the Right Model</div>
            <p className="text-sm text-gray-400">
              Different models excel at different tasks. GPT-4 for general tasks, Claude for creative writing.
            </p>
          </div>
          <div className="p-6 bg-gray-900/50 border border-gray-800 rounded-lg">
            <div className="text-laplace-500 font-semibold mb-2">🔄 Iterate & Refine</div>
            <p className="text-sm text-gray-400">
              If the first result isn't perfect, refine your prompt and try again.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Generate;
