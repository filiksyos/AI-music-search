/**
 * Configuration Module Barrel Exports
 * Provides clean imports for API configuration throughout the application
 */

export {
  API_CONFIG,
  SPOTIFY_CONFIG,
  OPENROUTER_CONFIG,
  GENERAL_CONFIG,
  HTTP_CONFIG,
  API_ENDPOINTS,
  validateApiConfig,
} from './api';

// Re-export everything from api.ts for convenience
export * from './api';