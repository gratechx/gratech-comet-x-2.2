const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Gratech Comet-X API',
      version: '1.0.0',
      description: `
# 🚀 منصة Comet-X للذكاء الاصطناعي

منصة ذكاء اصطناعي محلية مع بنية ثلاثية الفصوص:  
- **الفص التنفيذي**:  Service Worker - التحكم وإدارة الذاكرة
- **الفص الحسي**: Shadow DOM - الإدخال والسياق  
- **الفص المعرفي**: Offscreen Canvas - الاستدلال والنماذج المحلية

## 🔐 الأمان
- OIDC authentication عبر Azure
- CodeQL security scanning
- Trivy vulnerability scanning
- Rate limiting على كل endpoints
      `.trim(),
      contact: {
        name: 'GRATECH Security Team',
        email: 'security@gratech.sa',
        url: 'https://ai.gratech.sa'
      },
      license: {
        name: 'Proprietary - GRATECH',
        url:  'https://github.com/Grar00t/gratech-comet-x/blob/main/SECURITY.md'
      }
    },
    servers: [
      {
        url: 'https://api.gratech.sa',
        description: '🌐 Production Server (Azure Container Apps)'
      },
      {
        url: 'http://localhost:3000',
        description: '💻 Development Server'
      }
    ],
    tags: [
      {
        name: 'Health',
        description: '🏥 Health check endpoints للمراقبة'
      },
      {
        name: 'Chat',
        description: '💬 AI chat endpoints للتفاعل مع النماذج'
      },
      {
        name: 'Models',
        description: '🤖 إدارة نماذج الذكاء الاصطناعي'
      },
      {
        name: 'System',
        description: '⚙️ معلومات النظام والمراقبة'
      }
    ],
    components: {
      schemas: {
        HealthResponse: {
          type: 'object',
          properties: {
            status: { type: 'string', example: 'healthy' },
            timestamp: { type: 'string', format: 'date-time' },
            service: { type: 'string', example: 'gratech-comet-api' },
            version: { type: 'string', example: '1.0.0' }
          }
        }
      }
    }
  },
  apis: ['./src/server.js', './src/routes/**/*.js']
};

module.exports = swaggerJsdoc(options);
