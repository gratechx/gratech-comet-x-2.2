import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Send, 
  Plus, 
  Menu, 
  Settings, 
  Upload, 
  Brain,
  Sparkles,
  Code,
  History,
  Home,
  FileText
} from 'lucide-react';
import axios from 'axios';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  thinking?: string;
  code?: string;
  timestamp: Date;
}

interface ChatHistory {
  id: string;
  title: string;
  timestamp: Date;
}

const AI_MODELS = [
  { id: 'gpt-4.1', name: 'GPT-4.1', status: 'available' },
  { id: 'gpt-4.1-mini', name: 'GPT-4.1 Mini', status: 'available' },
  { id: 'gpt-4o', name: 'GPT-4o', status: 'available' },
  { id: 'deepseek-r1', name: 'DeepSeek-R1', status: 'available' },
  { id: 'claude-sonnet-4-5', name: 'Claude Sonnet 4.5', status: 'available' },
  { id: 'claude-opus-4-5', name: 'Claude Opus 4.5', status: 'available' },
  { id: 'llama-4-maverick', name: 'Llama 4 Maverick', status: 'available' },
];

function Chat() {
  const navigate = useNavigate();
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [selectedModel, setSelectedModel] = useState('gpt-4o');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [chatHistory] = useState<ChatHistory[]>([
    { id: '1', title: 'GraTech AI Platform', timestamp: new Date() },
    { id: '2', title: 'Azure AI Models', timestamp: new Date(Date.now() - 86400000) },
  ]);
  const [isStreaming, setIsStreaming] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsStreaming(true);

    try {
      const response = await axios.post('/api/v1/chat', {
        message: input,
        model: selectedModel,
      });

      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: response.data.response || 'No response',
        thinking: selectedModel.includes('deepseek') ? 'Analyzing with DeepSeek-R1...' : undefined,
        timestamp: new Date(),
      };

      setMessages(prev => [...prev, aiMessage]);
    } catch (error) {
      console.error('Error sending message:', error);
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: '❌ Error connecting to API. Please check backend status.',
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsStreaming(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleFileUpload = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setInput(prev => prev + `\n[File: ${file.name}]`);
    }
  };

  return (
    <div className="flex h-screen bg-gray-950 text-gray-100">
      {/* Sidebar */}
      {sidebarOpen && (
        <div className="w-80 bg-gray-900 border-r border-gray-800 flex flex-col">
          <div className="p-4 border-b border-gray-800">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Sparkles className="w-6 h-6 text-laplace-500" />
                <h1 className="text-xl font-bold">GraTech AI</h1>
              </div>
              <button
                onClick={() => setSidebarOpen(false)}
                className="p-2 hover:bg-gray-800 rounded-lg transition-colors"
              >
                <Menu className="w-5 h-5" />
              </button>
            </div>
            <button className="w-full flex items-center gap-2 px-4 py-3 bg-laplace-600 hover:bg-laplace-700 rounded-lg transition-colors mb-2">
              <Plus className="w-5 h-5" />
              New Chat
            </button>
            <button
              onClick={() => navigate('/')}
              className="w-full flex items-center gap-2 px-4 py-3 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors"
            >
              <Home className="w-5 h-5" />
              Home
            </button>
          </div>

          {/* Chat History */}
          <div className="flex-1 overflow-y-auto p-4">
            <div className="flex items-center gap-2 text-sm text-gray-400 mb-3">
              <History className="w-4 h-4" />
              <span>Recent Chats</span>
            </div>
            {chatHistory.map(chat => (
              <div
                key={chat.id}
                className="p-3 mb-2 bg-gray-800/50 hover:bg-gray-800 rounded-lg cursor-pointer transition-colors"
              >
                <div className="text-sm font-medium truncate">{chat.title}</div>
                <div className="text-xs text-gray-500 mt-1">
                  {chat.timestamp.toLocaleDateString()}
                </div>
              </div>
            ))}
          </div>

          {/* Quick Actions */}
          <div className="p-4 border-t border-gray-800 space-y-2">
            <button
              onClick={() => navigate('/generate')}
              className="w-full flex items-center gap-2 px-4 py-3 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors"
            >
              <FileText className="w-5 h-5" />
              Generate Content
            </button>
            <button className="w-full flex items-center gap-2 px-4 py-3 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors">
              <Settings className="w-5 h-5" />
              Settings
            </button>
          </div>
        </div>
      )}

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="h-16 border-b border-gray-800 flex items-center justify-between px-6">
          {!sidebarOpen && (
            <button
              onClick={() => setSidebarOpen(true)}
              className="p-2 hover:bg-gray-800 rounded-lg transition-colors"
            >
              <Menu className="w-5 h-5" />
            </button>
          )}
          
          {/* Model Selector */}
          <div className="flex items-center gap-3">
            <Brain className="w-5 h-5 text-laplace-500" />
            <select
              value={selectedModel}
              onChange={(e) => setSelectedModel(e.target.value)}
              className="px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-laplace-500 transition-colors"
            >
              {AI_MODELS.map(model => (
                <option key={model.id} value={model.id}>
                  {model.name}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-400">Azure AI Platform</span>
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6">
          {messages.length === 0 ? (
            <div className="h-full flex items-center justify-center">
              <div className="text-center max-w-2xl">
                <Sparkles className="w-16 h-16 text-laplace-500 mx-auto mb-4" />
                <h2 className="text-2xl font-bold mb-2">مرحباً بك في GraTech AI</h2>
                <h3 className="text-xl text-gray-300 mb-4">Welcome to GraTech AI</h3>
                <p className="text-gray-400 mb-8">
                  Choose your AI model and start chatting. We support multiple models from Azure OpenAI, Claude, DeepSeek, and more.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-gray-900 border border-gray-800 rounded-lg text-left">
                    <div className="text-laplace-500 font-semibold mb-2">💬 Ask anything</div>
                    <div className="text-sm text-gray-400">Get answers in Arabic or English</div>
                  </div>
                  <div className="p-4 bg-gray-900 border border-gray-800 rounded-lg text-left">
                    <div className="text-laplace-500 font-semibold mb-2">🎨 Be creative</div>
                    <div className="text-sm text-gray-400">Generate content with AI</div>
                  </div>
                  <div className="p-4 bg-gray-900 border border-gray-800 rounded-lg text-left">
                    <div className="text-laplace-500 font-semibold mb-2">🧠 Multiple models</div>
                    <div className="text-sm text-gray-400">Switch between AI models</div>
                  </div>
                  <div className="p-4 bg-gray-900 border border-gray-800 rounded-lg text-left">
                    <div className="text-laplace-500 font-semibold mb-2">⚡ Fast & reliable</div>
                    <div className="text-sm text-gray-400">Powered by Azure</div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="max-w-4xl mx-auto space-y-6">
              {messages.map(message => (
                <div key={message.id} className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={message.role === 'user' ? 'user-message' : 'ai-message'}>
                    {message.thinking && (
                      <div className="thinking-block mb-3">
                        <div className="flex items-center gap-2 text-laplace-400 mb-2">
                          <Brain className="w-4 h-4 animate-pulse" />
                          <span className="text-sm font-semibold">Thinking...</span>
                        </div>
                        <div className="text-sm text-gray-300">{message.thinking}</div>
                      </div>
                    )}
                    <div className="whitespace-pre-wrap">{message.content}</div>
                    {message.code && (
                      <div className="code-block mt-3">
                        <div className="flex items-center gap-2 text-gray-400 mb-2">
                          <Code className="w-4 h-4" />
                          <span className="text-xs">Code</span>
                        </div>
                        <pre className="text-green-400">{message.code}</pre>
                      </div>
                    )}
                    <div className="text-xs text-gray-500 mt-2">
                      {message.timestamp.toLocaleTimeString()}
                    </div>
                  </div>
                </div>
              ))}
              {isStreaming && (
                <div className="flex justify-start">
                  <div className="ai-message">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-laplace-500 rounded-full animate-pulse"></div>
                      <div className="w-2 h-2 bg-laplace-500 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
                      <div className="w-2 h-2 bg-laplace-500 rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>
          )}
        </div>

        {/* Input Area */}
        <div className="border-t border-gray-800 p-4">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-end gap-3">
              <button
                onClick={handleFileUpload}
                className="p-3 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors"
              >
                <Upload className="w-5 h-5" />
              </button>
              <input
                ref={fileInputRef}
                type="file"
                className="hidden"
                onChange={handleFileChange}
              />
              <div className="flex-1 bg-gray-900 border border-gray-700 rounded-lg focus-within:border-laplace-500 transition-colors">
                <textarea
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="اكتب رسالتك هنا... / Type your message here..."
                  className="w-full px-4 py-3 bg-transparent resize-none focus:outline-none"
                  rows={3}
                />
              </div>
              <button
                onClick={handleSendMessage}
                disabled={!input.trim() || isStreaming}
                className="p-3 bg-laplace-600 hover:bg-laplace-700 disabled:bg-gray-800 disabled:cursor-not-allowed rounded-lg transition-colors"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
            <div className="mt-2 text-xs text-gray-500 text-center">
              GraTech AI Platform - Powered by Azure AI Services
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Chat;
