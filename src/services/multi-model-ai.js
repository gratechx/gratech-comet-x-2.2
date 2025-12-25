import { AzureOpenAI } from "openai";

// Azure OpenAI configurations
const configs = {
  'gpt-4.1': {
    endpoint: process.env.AZURE_OPENAI_ENDPOINT || 'https://gratech-openai.openai.azure.com/',
    apiKey: process.env.AZURE_OPENAI_KEY,
    deployment: 'gpt-4.1',
    provider: 'Azure OpenAI',
    region: 'eastus',
    apiVersion: '2024-10-21'
  },
  'gpt-4.1-mini': {
    endpoint: process.env.AZURE_OPENAI_ENDPOINT || 'https://gratech-openai.openai.azure.com/',
    apiKey: process.env.AZURE_OPENAI_KEY,
    deployment: 'gpt-4.1-mini',
    provider: 'Azure OpenAI',
    region: 'eastus',
    apiVersion: '2024-10-21'
  },
  'gpt-4o': {
    endpoint: process.env.AZURE_OPENAI_ENDPOINT || 'https://gratech-openai.openai.azure.com/',
    apiKey: process.env.AZURE_OPENAI_KEY,
    deployment: 'gpt-4o',
    provider: 'Azure OpenAI',
    region: 'eastus',
    apiVersion: '2024-10-21'
  },
  'deepseek-r1': {
    endpoint: process.env.GRATECHAGENT_ENDPOINT || 'https://gratechagent-1-resource.openai.azure.com/',
    apiKey: process.env.GRATECHAGENT_KEY,
    deployment: 'DeepSeek-R1',
    provider: 'Azure AI',
    region: 'eastus2',
    apiVersion: '2024-10-21'
  },
  'claude-sonnet-4-5': {
    endpoint: process.env.ADMIN1533_ENDPOINT || 'https://admin-1533-resource.openai.azure.com/',
    apiKey: process.env.ADMIN1533_KEY,
    deployment: 'claude-sonnet-4-5',
    provider: 'Azure AI',
    region: 'eastus2',
    apiVersion: '2024-10-21'
  },
  'claude-opus-4-5': {
    endpoint: process.env.ADMIN1533_ENDPOINT || 'https://admin-1533-resource.openai.azure.com/',
    apiKey: process.env.ADMIN1533_KEY,
    deployment: 'claude-opus-4-5',
    provider: 'Azure AI',
    region: 'eastus2',
    apiVersion: '2024-10-21'
  },
  'llama-4-maverick': {
    endpoint: process.env.ADMIN0242_ENDPOINT || 'https://admin-0242-resource.openai.azure.com/',
    apiKey: process.env.ADMIN0242_KEY,
    deployment: 'Llama-4-Maverick-17B-128E-Instruct-FP8',
    provider: 'Azure AI',
    region: 'australiaeast',
    apiVersion: '2024-10-21'
  }
};

// Get available models
export function getAvailableModels() {
  return Object.entries(configs).map(([id, config]) => ({
    id,
    name: id.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' '),
    deployment: config.deployment,
    provider: config.provider,
    region: config.region,
    status: config.apiKey ? 'available' : 'unavailable',
    capabilities: ['chat', 'completion']
  }));
}

// Chat with any model
export async function chat(modelId, messages) {
  const config = configs[modelId];
  
  if (!config) {
    return {
      success: false,
      error: `Model ${modelId} not found`
    };
  }

  if (!config.apiKey) {
    return {
      success: false,
      error: `API key not configured for ${modelId}`
    };
  }

  try {
    console.log(`🤖 Calling ${config.provider} ${config.deployment}...`);
    
    const client = new AzureOpenAI({
      endpoint: config.endpoint,
      apiKey: config.apiKey,
      deployment: config.deployment,
      apiVersion: config.apiVersion
    });

    const result = await client.chat.completions.create({
      model: config.deployment,
      messages: messages,
      max_tokens: 4096,
      temperature: 0.7,
    });

    console.log(`✅ Response received from ${config.deployment}`);

    return {
      success: true,
      response: result.choices[0].message.content,
      model: modelId,
      deployment: config.deployment,
      provider: config.provider,
      usage: result.usage,
    };
  } catch (error) {
    console.error(`❌ ${config.provider} Error:`, error.message);
    return {
      success: false,
      error: error.message,
      model: modelId
    };
  }
}

// Generate content (specialized prompts)
export async function generateContent(modelId, type, prompt, options = {}) {
  const systemPrompts = {
    tweet: 'أنت خبير في كتابة التغريدات الجذابة. اكتب تغريدة قصيرة ومؤثرة (280 حرف كحد أقصى) بناءً على الموضوع المعطى.',
    article: 'أنت كاتب محترف. اكتب مقالة شاملة ومنظمة بأسلوب احترافي حول الموضوع المعطى.',
    email: 'أنت خبير في كتابة الإيميلات الاحترافية. اكتب إيميل رسمي ومهذب حول الموضوع المعطى.',
    code: 'أنت مبرمج خبير. اكتب كود نظيف وموثق بناءً على المتطلبات المعطاة.',
    summary: 'أنت خبير في التلخيص. قم بتلخيص النص المعطى بشكل مختصر ومفيد.',
  };

  const systemPrompt = systemPrompts[type] || 'أنت مساعد ذكي ومفيد.';

  const messages = [
    { role: 'system', content: systemPrompt },
    { role: 'user', content: prompt }
  ];

  return await chat(modelId, messages);
}
