const express = require('express');
const router = express.Router();

/**
 * @swagger
 * /api/v1/chat:
 *   post:
 *     summary: إرسال رسالة للذكاء الاصطناعي
 *     tags:  [Chat]
 *     requestBody: 
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties: 
 *               message:  { type: string, example: 'مرحبا، كيف حالك؟' }
 *               model: { type: string, default: 'llama-3.2' }
 *     responses:
 *       200:
 *         description: رد ناجح
 *       400:
 *         description:  خطأ في الطلب
 */
router.post('/chat', async (req, res) => {
  try {
    const { message, model = 'llama-3.2' } = req.body;
    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }
    res.json({
      response: '🤖 Echo from Comet-X:  ' + message,
      model:  model,
      timestamp: new Date().toISOString(),
      tokens_used: message.length
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/**
 * @swagger
 * /api/v1/models:
 *   get: 
 *     summary: قائمة النماذج المتاحة
 *     tags: [Models]
 *     responses:
 *       200:
 *         description: قائمة النماذج
 */
router.get('/models', (req, res) => {
  res.json({
    models: [
      { id: 'llama-3.2', name: 'Llama 3.2', size: '3B', status: 'available' },
      { id: 'deepseek-r1', name: 'DeepSeek R1', size: '1.5B', status: 'coming_soon' }
    ],
    total: 2
  });
});

/**
 * @swagger
 * /api/v1/status:
 *   get: 
 *     summary: حالة النظام
 *     tags:  [System]
 *     responses: 
 *       200:
 *         description: معلومات النظام
 */
router.get('/status', (req, res) => {
  res.json({
    status: 'operational',
    uptime: process.uptime(),
    memory: process.memoryUsage(),
    node_version: process.version,
    architecture: 'Three-Lobe (Executive/Sensory/Cognitive)'
  });
});

module.exports = router;
