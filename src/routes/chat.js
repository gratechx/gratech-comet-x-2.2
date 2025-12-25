import express from 'express';
import { chat, generateContent, getAvailableModels } from '../services/multi-model-ai.js';

const router = express.Router();

// Chat endpoint with model selection
router.post('/chat', async (req, res) => {
  try {
    const { message, model = 'gpt-4o', history = [] } = req.body;
    
    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }

    console.log(`📩 Received message for ${model}:`, message.substring(0, 50) + '...');

    const messages = [
      {
        role: 'system',
        content: 'أنت مساعد ذكي من GraTech AI Platform. تجيب بالعربية والإنجليزية بطريقة احترافية ومفيدة.'
      },
      ...history,
      { role: 'user', content: message }
    ];

    const result = await chat(model, messages);

    if (result.success) {
      res.json({
        response: result.response,
        model: result.model,
        deployment: result.deployment,
        provider: result.provider,
        usage: result.usage,
        timestamp: new Date().toISOString(),
      });
    } else {
      res.status(500).json({ error: result.error });
    }
  } catch (error) {
    console.error('❌ Chat error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Content generation endpoint
router.post('/generate', async (req, res) => {
  try {
    const { type, prompt, model = 'gpt-4o' } = req.body;
    
    if (!type || !prompt) {
      return res.status(400).json({ error: 'Type and prompt are required' });
    }

    console.log(`🎨 Generating ${type} content with ${model}...`);

    const result = await generateContent(model, type, prompt);

    if (result.success) {
      res.json({
        content: result.response,
        type,
        model: result.model,
        deployment: result.deployment,
        provider: result.provider,
        usage: result.usage,
        timestamp: new Date().toISOString(),
      });
    } else {
      res.status(500).json({ error: result.error });
    }
  } catch (error) {
    console.error('❌ Generate error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Get available models
router.get('/models', (req, res) => {
  const models = getAvailableModels();
  res.json({
    models,
    total: models.length,
    timestamp: new Date().toISOString()
  });
});

export default router;
