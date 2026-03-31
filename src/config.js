/**
 * Frontend Configuration
 * Handles environment-specific variables and API endpoints.
 */

const CONFIG = {
  API_BASE_URL: import.meta.env.VITE_API_URL || 'http://localhost:5000',
  ENDPOINTS: {
    HEALTH_CHECK: '/',
    RISK_DATA: '/api/risks',
    SCAN: '/api/scan',
  },
  APP_NAME: 'NocturnIQ',
  VERSION: '1.0.4-HEAT',
};

export default CONFIG;
