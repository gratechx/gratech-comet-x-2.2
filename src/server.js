import express from 'express';
import cors from 'cors';
import chatRouter from './routes/chat.js';

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors({
  origin: [
    'https://ai.gratech.sa',
    'https://victorious-bay-0a869ca0f.3.azurestaticapps. net',
    'http://localhost:5173'
  ],
  credentials: true
}));
app.use(express.json());

// Health Check
app.get('/health', (req, res) => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    service: 'gratech-comet-api',
    version: '1.0.0',
    ai: 'Azure OpenAI GPT-4o'
  });
});

// Models endpoint is now handled by chat router

// Status endpoint
app.get('/api/v1/status', (req, res) => {
  res.json({
    status: 'operational',
    uptime: process.uptime(),
    memory: process.memoryUsage(),
    node_version: process.version,
    environment: process.env.NODE_ENV || 'production'
  });
});

// API Routes
app. use('/api/v1', chatRouter);

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Not found' });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`🤖 AI Model: Azure OpenAI GPT-4o`);
  console.log(`🔗 Endpoint: ${process.env.AZURE_OPENAI_ENDPOINT}`);
});
