# CometX Frontend

React + TypeScript + Tailwind CSS frontend for the CometX AI Platform.

## 🚀 Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm preview
```

## 🐳 Docker

```bash
# Build Docker image
docker build -t cometx-frontend .

# Run container
docker run -p 80:80 cometx-frontend
```

## 🎨 Features

- Dark theme with Laplace color scheme
- AI model selector (DeepSeek-R1, GPT-4, Claude, Llama)
- Thinking/Reasoning block display
- Code syntax highlighting
- File upload support
- Chat history sidebar
- Streaming effect for responses
- SSH Terminal component

## 📦 Tech Stack

- React 18.3
- TypeScript
- Vite
- Tailwind CSS
- Lucide React (icons)
- Axios (HTTP client)

## 🔗 API Integration

The frontend connects to the backend API at `http://localhost:3000` by default.
Configure the API URL in `vite.config.ts`.
