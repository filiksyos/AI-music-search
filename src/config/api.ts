/**
 * API Configuration
 * Manages environment variables, API endpoints, and configuration objects
 * for Spotify and OpenRouter APIs
 */

// Environment variable validation and loading
export const API_CONFIG = {
  // Spotify API Configuration
  spotify: {
    clientId: import.meta.env.VITE_SPOTIFY_CLIENT_ID || process.env.SPOTIFY_CLIENT_ID || '',
    clientSecret: import.meta.env.VITE_SPOTIFY_CLIENT_SECRET || process.env.SPOTIFY_CLIENT_SECRET || '',
    baseUrl: 'https://api.spotify.com/v1',
    authUrl: 'https://accounts.spotify.com/api/token',
    scopes: ['user-read-private', 'user-read-email', 'playlist-read-private', 'user-library-read'],
    timeout: 10000, // 10 seconds
  },
  
  // OpenRouter API Configuration
  openRouter: {
    apiKey: import.meta.env.VITE_OPENROUTER_API_KEY || process.env.OPENROUTER_API_KEY || '',
    baseUrl: 'https://openrouter.ai/api/v1',
    timeout: 30000, // 30 seconds for AI processing
    defaultModel: 'anthropic/claude-3-sonnet-20240229',
  },

  // General Configuration
  general: {
    environment: import.meta.env.MODE || process.env.NODE_ENV || 'development',
    isDevelopment: (import.meta.env.MODE || process.env.NODE_ENV) === 'development',
    isProduction: (import.meta.env.MODE || process.env.NODE_ENV) === 'production',
  },
} as const;

/**
 * Validates that all required environment variables are present
 * @throws Error if required environment variables are missing
 */
export const validateApiConfig = (): void => {
  const requiredVars = [
    { key: 'SPOTIFY_CLIENT_ID', value: API_CONFIG.spotify.clientId },
    { key: 'SPOTIFY_CLIENT_SECRET', value: API_CONFIG.spotify.clientSecret },
    { key: 'OPENROUTER_API_KEY', value: API_CONFIG.openRouter.apiKey },
  ];

  const missingVars = requiredVars.filter(({ value }) => !value || value.trim() === '');

  if (missingVars.length > 0) {
    const missingKeys = missingVars.map(({ key }) => key).join(', ');
    throw new Error(
      `Missing required environment variables: ${missingKeys}. ` +
      'Please check your .env file and ensure all required API credentials are set.'
    );
  }
};

/**
 * HTTP request configuration defaults
 */
export const HTTP_CONFIG = {
  defaultHeaders: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
  retryAttempts: 3,
  retryDelay: 1000, // 1 second
} as const;

/**
 * API endpoint constants
 */
export const API_ENDPOINTS = {
  spotify: {
    search: '/search',
    track: '/tracks',
    album: '/albums',
    artist: '/artists',
    playlist: '/playlists',
    me: '/me',
  },
  openRouter: {
    chat: '/chat/completions',
    models: '/models',
  },
} as const;

// Export individual configurations for convenience
export const { spotify: SPOTIFY_CONFIG, openRouter: OPENROUTER_CONFIG, general: GENERAL_CONFIG } = API_CONFIG;