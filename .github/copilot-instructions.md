# GitHub Copilot Instructions for Gratech CometX

## Project Overview

**Gratech CometX** is a secure AI platform with a Three-Lobe Architecture featuring:
- **Executive Lobe**: Service Worker (Control & Memory)
- **Sensory Lobe**: Shadow DOM (Input & Context)
- **Cognitive Lobe**: Offscreen Canvas (Local AI Models)

This is a bilingual project (Arabic/English) with RTL support, designed as a modern web application for AI interactions.

## Architecture

### Tech Stack
- **Frontend**: React 18.3 + TypeScript + Vite + Tailwind CSS
- **Backend**: Node.js 20 + Express API
- **Containerization**: Docker & Docker Compose
- **Deployment**: Azure Static Web Apps, GitHub Pages
- **CI/CD**: GitHub Actions with Azure OIDC authentication

### Project Structure
```
gratech-comet-x/
├── frontend/              # React frontend application
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── config/        # Configuration JSON files
│   │   ├── config.ts      # TypeScript configuration
│   │   └── App.tsx        # Main application component
│   ├── package.json
│   └── vite.config.ts
├── src/                   # Backend Express API
│   ├── routes/            # API route handlers
│   ├── services/          # Business logic services
│   └── server.js          # Main server file
├── docker-compose.yml     # Multi-container orchestration
├── package.json           # Backend dependencies
└── .github/
    └── workflows/         # CI/CD pipelines
```

## Development

### Prerequisites
- Node.js 20 or higher
- npm (comes with Node.js)
- Docker & Docker Compose (for containerized development)

### Building and Running

#### Backend API
```bash
# Install dependencies
npm ci

# Start development server (with hot reload)
npm run dev

# Start production server
npm start

# API runs on http://localhost:3000
# Swagger docs available at http://localhost:3000/docs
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

# Lint code
npm run lint

# Frontend runs on http://localhost:5173
```

#### Docker Compose (Recommended)
```bash
# Build and start all services
docker-compose up --build

# Services:
# - Frontend: http://localhost (port 80)
# - Backend API: http://localhost:3000
```

### Testing
Currently, this project does not have automated tests. When adding tests:
- Place frontend tests in `frontend/src/**/*.test.tsx` or `frontend/src/**/*.spec.tsx`
- Follow React Testing Library patterns
- Use Jest or Vitest for test runner
- Backend tests should go in `src/**/*.test.js`

## Code Style and Conventions

### TypeScript/JavaScript
- Use **ES modules** (`import`/`export`) throughout
- **Strict TypeScript** configuration enabled in frontend
- Use **functional components** with React Hooks
- Define **interfaces** for props and complex objects
- Follow **ESLint** rules configured in `.eslintrc.json`
- Prefer `const` over `let`, avoid `var`
- Use meaningful variable names (avoid single letters except in loops)

### React Patterns
- Use TypeScript interfaces for component props
- Prefer functional components with hooks (`useState`, `useEffect`, etc.)
- Keep components focused and single-purpose
- Extract reusable logic into custom hooks
- Use `React.FC` or explicit function declarations

### Styling
- **Tailwind CSS** for all styling (utility-first approach)
- Use custom **Laplace color scheme** for dark theme:
  - Primary: `laplace-500` (#667eea)
  - Dark backgrounds: `laplace-900` to `laplace-950`
  - Use shades from 50 (lightest) to 950 (darkest)
- **Dark mode by default** (class-based)
- Use **Lucide React** icons (already installed)
- Follow responsive design principles (mobile-first)

### API Design
- RESTful endpoints under `/api/v1/`
- Use proper HTTP methods (GET, POST, PUT, DELETE)
- Return JSON responses
- Include proper error handling with status codes
- Document endpoints in Swagger (see `/docs`)

### File Naming
- Components: `PascalCase.tsx` (e.g., `SSHTerminal.tsx`)
- Utilities/Services: `camelCase.ts` or `camelCase.js`
- Routes: `kebab-case.js` (e.g., `chat.js`)
- Config files: lowercase with hyphens (e.g., `vite.config.ts`)

### Error Handling
- Backend: Centralized error handling middleware
- Hide stack traces in production
- Show detailed errors in development
- Use try-catch blocks for async operations
- Pass errors to `next(error)` in Express routes

### Comments
- Write self-documenting code with clear variable/function names
- Add JSDoc comments for complex functions
- Document "why" not "what" in comments
- Use bilingual comments when appropriate (Arabic/English)

## Security

### Best Practices
- **Never commit secrets** (use GitHub Secrets)
- Use **Azure OIDC** with federated credentials (no long-lived secrets)
- Enable **CodeQL** analysis (already configured)
- Use **Dependabot** for dependency updates
- Scan Docker images with **Trivy** (configured)
- **CORS** is properly configured in backend

### Required Security Checks
- CodeQL: `.github/workflows/codeql-analysis.yml`
- Trivy: `.github/workflows/security-trivy-sarif.yml`
- Branch protection on `main` (PR + status checks required)

### Secrets Management
- Store sensitive data in `.env` files (gitignored)
- Use GitHub Secrets for CI/CD variables
- Never log sensitive information
- Use environment variables: `process.env.VARIABLE_NAME`

## Deployment

### Workflows
- **Azure Static Web Apps**: `.github/workflows/azure-static-web-apps.yml`
- **Azure Static Web**: `.github/workflows/azure-static-web.yml`
- **GitHub Pages**: `.github/workflows/pages.yml`
- **Deployment**: `.github/workflows/deploy.yml`
- **Frontend Deployment**: `.github/workflows/deploy-frontend.yml`
- **Docker GHCR**: `.github/workflows/docker-publish-ghcr.yml`
- **CodeQL Analysis**: `.github/workflows/codeql-analysis.yml`
- **Security Trivy**: `.github/workflows/security-trivy-sarif.yml`
- **Update Model Status**: `.github/workflows/update-model-status.yml`
- **OIDC Smoke Test**: `.github/workflows/oidc-smoke-test.yml`

### Container Registry
- Images pushed to GitHub Container Registry (GHCR)
- Tagged as `ghcr.io/grar00t/gratech-comet-x:latest`

### Azure Deployment
- Uses OIDC authentication (no secrets)
- Static Web Apps for frontend
- Container Apps for backend API

## API Endpoints

### Available Endpoints
- `GET /health` - Health check
- `GET /api/v1/models` - List available AI models
- `POST /api/v1/chat` - Send chat message
- `GET /api/v1/status` - System status
- `GET /docs` - Swagger API documentation

## Key Features

### Frontend Features
- ✅ Dark theme with custom Laplace color scheme
- ✅ AI model selector (DeepSeek-R1, GPT-4, Claude, Llama)
- ✅ Thinking/reasoning block display
- ✅ Code syntax highlighting
- ✅ File upload support
- ✅ Chat history sidebar
- ✅ Streaming effect for responses
- ✅ SSH Terminal component with root connection support

### Backend Features
- ✅ RESTful API with Express
- ✅ CORS enabled for allowed origins
- ✅ Swagger/OpenAPI documentation
- ✅ Centralized error handling
- ✅ Health monitoring endpoints

## Dependencies Management

### Adding New Dependencies
- Frontend: `cd frontend && npm install <package>`
- Backend: `npm install <package>`
- Always commit `package-lock.json` files
- Check for security vulnerabilities (Dependabot will alert)

### Updating Dependencies
- Use `npm update` carefully
- Test thoroughly after updates
- Check breaking changes in changelogs

## Git Workflow

### Branch Protection
- `main` branch is protected
- PRs required for merging
- Status checks must pass

### Commit Messages
- Use clear, descriptive commit messages
- Start with verb in present tense (e.g., "Add", "Fix", "Update")
- Reference issue numbers when applicable

## Internationalization (i18n)

- Project supports **bilingual documentation** (Arabic/English)
- RTL (Right-to-Left) support for Arabic content
- Use Unicode for Arabic text
- Test both LTR and RTL layouts

## Troubleshooting

### Common Issues
1. **Port conflicts**: Backend runs on 3000, frontend on 5173
2. **CORS errors**: Check allowed origins in `src/server.js`
3. **Module not found**: Run `npm ci` or `npm install`
4. **Docker build fails**: Check Docker daemon is running
5. **TypeScript errors**: Check `tsconfig.json` configuration

### Debug Commands
```bash
# Check git status
git status

# View running processes
ps aux | grep node

# Check Docker containers
docker ps

# View Docker logs
docker-compose logs -f

# Check npm version
npm --version
```

## Additional Resources

- [Setup Guide](COMPREHENSIVE_SETUP_GUIDE.md)
- [Deployment Guide](DEPLOYMENT_GUIDE.md)
- [Security Policy](SECURITY.md)
- [Pull Request Template](PULL_REQUEST_TEMPLATE.md)

## Notes for Copilot

- This project emphasizes **minimal changes** - make surgical, precise edits
- Preserve existing code style and patterns
- Don't fix unrelated issues or broken tests
- Use existing libraries and tools - avoid adding new dependencies unless necessary
- Follow the security-first approach - never commit secrets
- Test changes locally before committing
- Check that builds pass: `npm run build` in frontend, `npm start` in backend
- Lint frontend code: `cd frontend && npm run lint`
