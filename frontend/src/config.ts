export const API_BASE_URL = 'https://api.gratech.sa/api/v1';
export const WS_URL = 'wss://api.gratech.sa';
export const HEALTH_CHECK_URL = 'https://api.gratech.sa/health';

export const config = {
  api: {
    baseUrl: API_BASE_URL,
    wsUrl: WS_URL,
    timeout: 30000,
  },
  app: {
    name: 'GraTech Comet',
    version: '1.0.0',
  },
};

export default config;
