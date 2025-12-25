# GraTech AI Platform - Deployment Guide

## 📋 Overview

This is the complete AI platform running on **ai.gratech.sa** with support for multiple Azure AI models.

### Features

- ✅ **Multi-Model Support**: GPT-4.1, Claude, DeepSeek-R1, Llama 4 Maverick
- ✅ **Chat Interface**: Interactive chat with model selection
- ✅ **Content Generation**: Generate tweets, articles, emails, code, and summaries
- ✅ **Bilingual**: Full Arabic and English support
- ✅ **Modern UI**: Built with React, TypeScript, and Tailwind CSS
- ✅ **Containerized**: Docker and docker-compose ready
- ✅ **Azure Native**: Deployed on Azure Container Apps

## 🏗️ Architecture

```
┌─────────────────────────────────────────────┐
│          Frontend (React + Vite)            │
│         Port 80 (Nginx + SPA)               │
└──────────────────┬──────────────────────────┘
                   │ HTTP/HTTPS
┌──────────────────▼──────────────────────────┐
│        Backend API (Node.js/Express)        │
│              Port 3000                      │
└──────────────────┬──────────────────────────┘
                   │
    ┌──────────────┼──────────────┐
    │              │              │
┌───▼──────┐ ┌────▼─────┐ ┌─────▼────┐
│ GPT-4.1  │ │  Claude  │ │ DeepSeek │
│  Azure   │ │  Azure   │ │  Azure   │
└──────────┘ └──────────┘ └──────────┘
```

## 🚀 Quick Start

### Prerequisites

- Node.js 20+
- Docker & Docker Compose
- Azure account with AI resources

### Local Development

#### 1. Clone the repository

```bash
git clone https://github.com/Grar00t/gratech-comet-x.git
cd gratech-comet-x
```

#### 2. Set up environment variables

```bash
cp .env.example .env
# Edit .env with your Azure API keys
```

#### 3. Run with Docker Compose

```bash
docker-compose up --build
```

Services will be available at:
- **Frontend**: http://localhost (port 80)
- **Backend API**: http://localhost:3000
- **API Health**: http://localhost:3000/health

### Manual Development

#### Backend

```bash
# Install dependencies
npm ci

# Start server
npm start

# Development mode with auto-reload
npm run dev
```

#### Frontend

```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## 🔑 Environment Variables

### Required Azure AI Credentials

```bash
# gratech-openai (eastus) - GPT-4.1, GPT-4o
AZURE_OPENAI_ENDPOINT=https://gratech-openai.openai.azure.com/
AZURE_OPENAI_KEY=your-key

# gratechagent-1-resource (eastus2) - DeepSeek-R1
GRATECHAGENT_ENDPOINT=https://gratechagent-1-resource.openai.azure.com/
GRATECHAGENT_KEY=your-key

# admin-1533-resource (eastus2) - Claude Sonnet/Opus
ADMIN1533_ENDPOINT=https://admin-1533-resource.openai.azure.com/
ADMIN1533_KEY=your-key

# admin-0242-resource (australiaeast) - Llama 4 Maverick
ADMIN0242_ENDPOINT=https://admin-0242-resource.openai.azure.com/
ADMIN0242_KEY=your-key
```

### Optional Configuration

```bash
NODE_ENV=production
PORT=3000
ALLOWED_ORIGINS=https://ai.gratech.sa,http://localhost
```

## 📡 API Endpoints

### Backend API (Port 3000)

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/health` | GET | Health check |
| `/api/v1/models` | GET | List available AI models |
| `/api/v1/chat` | POST | Chat with AI model |
| `/api/v1/generate` | POST | Generate content |
| `/api/v1/status` | GET | System status |

### Chat API Example

```bash
curl -X POST http://localhost:3000/api/v1/chat \
  -H "Content-Type: application/json" \
  -d '{
    "message": "Hello, how are you?",
    "model": "gpt-4o"
  }'
```

### Generate API Example

```bash
curl -X POST http://localhost:3000/api/v1/generate \
  -H "Content-Type: application/json" \
  -d '{
    "type": "tweet",
    "prompt": "Write a tweet about AI",
    "model": "gpt-4o"
  }'
```

## 🐳 Docker Deployment

### Build Images

```bash
# Backend
docker build -t gratech-ai-backend .

# Frontend
docker build -t gratech-ai-frontend ./frontend
```

### Run Containers

```bash
# Using docker-compose (recommended)
docker-compose up -d

# Or manually
docker run -d -p 3000:3000 --name backend gratech-ai-backend
docker run -d -p 80:80 --name frontend gratech-ai-frontend
```

## ☁️ Azure Container Apps Deployment

### Prerequisites

1. Azure CLI installed
2. Azure subscription
3. Resource group created
4. GitHub Container Registry access

### GitHub Secrets Required

Add these secrets to your GitHub repository:

```
AZURE_CLIENT_ID
AZURE_TENANT_ID
AZURE_SUBSCRIPTION_ID
AZURE_OPENAI_ENDPOINT
AZURE_OPENAI_KEY
GRATECHAGENT_ENDPOINT
GRATECHAGENT_KEY
ADMIN1533_ENDPOINT
ADMIN1533_KEY
ADMIN0242_ENDPOINT
ADMIN0242_KEY
```

### Automatic Deployment

Push to `main` branch to trigger deployment:

```bash
git push origin main
```

The workflow will:
1. Build Docker images
2. Push to GitHub Container Registry
3. Deploy to Azure Container Apps
4. Configure environment variables
5. Output application URLs

### Manual Deployment

```bash
# Create resource group
az group create --name gratech-ai-rg --location eastus

# Create Container Apps environment
az containerapp env create \
  --name gratech-ai-env \
  --resource-group gratech-ai-rg \
  --location eastus

# Deploy backend
az containerapp create \
  --name gratech-ai-backend \
  --resource-group gratech-ai-rg \
  --environment gratech-ai-env \
  --image ghcr.io/grar00t/gratech-comet-x-backend:latest \
  --target-port 3000 \
  --ingress external \
  --env-vars NODE_ENV=production AZURE_OPENAI_KEY=xxx

# Deploy frontend
az containerapp create \
  --name gratech-ai-frontend \
  --resource-group gratech-ai-rg \
  --environment gratech-ai-env \
  --image ghcr.io/grar00t/gratech-comet-x-frontend:latest \
  --target-port 80 \
  --ingress external
```

## 🔒 Security

- All API keys stored as GitHub secrets
- HTTPS enforced in production
- CORS configured for allowed origins
- Security headers in nginx
- Container scanning with Trivy
- CodeQL analysis enabled

## 🧪 Testing

```bash
# Backend tests
npm test

# Frontend tests
cd frontend && npm test

# Lint
npm run lint
cd frontend && npm run lint

# Build test
npm run build
cd frontend && npm run build
```

## 📊 Available AI Models

| Model | Provider | Region | Capabilities |
|-------|----------|--------|--------------|
| GPT-4.1 | Azure OpenAI | eastus | Chat, completion |
| GPT-4.1-mini | Azure OpenAI | eastus | Fast chat |
| GPT-4o | Azure OpenAI | eastus | Chat, vision |
| Claude Sonnet 4.5 | Azure AI | eastus2 | Chat, reasoning |
| Claude Opus 4.5 | Azure AI | eastus2 | Advanced chat |
| DeepSeek-R1 | Azure AI | eastus2 | Reasoning |
| Llama 4 Maverick | Azure AI | australiaeast | Open source |

## 🛠️ Troubleshooting

### Backend not connecting

```bash
# Check logs
docker logs cometx-api

# Test health endpoint
curl http://localhost:3000/health
```

### Frontend 404 errors

Ensure nginx.conf properly handles SPA routing:
```nginx
location / {
    try_files $uri $uri/ /index.html;
}
```

### API proxy not working

Check docker-compose networking:
```yaml
networks:
  cometx-network:
    driver: bridge
```

## 📝 License

MIT

## 👥 Support

For issues and questions:
- GitHub Issues: https://github.com/Grar00t/gratech-comet-x/issues
- Documentation: https://grar00t.github.io/gratech-comet-x/

---

**Built with ❤️ by GraTech**
