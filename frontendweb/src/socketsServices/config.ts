// frontendweb/src/socketsServices/config.ts
// url du chat service, configurable via .env
export const CHAT_SERVICE_URL = process.env.REACT_APP_CHAT_API_URL || 'http://localhost:3005';

// constantes pour socket.io
export const SOCKET_RECONNECTION_ATTEMPTS = 20;
export const SOCKET_RECONNECTION_DELAY = 500;
export const SOCKET_RECONNECTION_DELAY_MAX = 2000;
export const SOCKET_TIMEOUT = 30000; // 30 secondes