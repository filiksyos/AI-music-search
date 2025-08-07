/**
 * API-related TypeScript type definitions
 * Shared interfaces and types for API interactions
 */

// Environment Variables Interface
export interface EnvironmentVariables {
  SPOTIFY_CLIENT_ID: string;
  SPOTIFY_CLIENT_SECRET: string;
  OPENROUTER_API_KEY: string;
  NODE_ENV: 'development' | 'production' | 'test';
}

// API Configuration Interfaces
export interface SpotifyApiConfig {
  clientId: string;
  clientSecret: string;
  baseUrl: string;
  authUrl: string;
  scopes: string[];
  timeout: number;
}

export interface OpenRouterApiConfig {
  apiKey: string;
  baseUrl: string;
  timeout: number;
  defaultModel: string;
}

export interface GeneralConfig {
  environment: string;
  isDevelopment: boolean;
  isProduction: boolean;
}

export interface ApiConfig {
  spotify: SpotifyApiConfig;
  openRouter: OpenRouterApiConfig;
  general: GeneralConfig;
}

// HTTP Configuration Interface
export interface HttpConfig {
  defaultHeaders: Record<string, string>;
  retryAttempts: number;
  retryDelay: number;
}

// Common API Response Types
export interface ApiResponse<T = any> {
  data?: T;
  error?: string;
  status: number;
  statusText: string;
}

export interface ApiError {
  message: string;
  status?: number;
  code?: string;
  details?: any;
}

// Spotify API Types
export interface SpotifyAuthResponse {
  access_token: string;
  token_type: string;
  expires_in: number;
  scope?: string;
}

export interface SpotifyTrack {
  id: string;
  name: string;
  artists: Array<{ id: string; name: string }>;
  album: {
    id: string;
    name: string;
    images: Array<{ url: string; height: number; width: number }>;
  };
  duration_ms: number;
  external_urls: { spotify: string };
  preview_url: string | null;
  popularity: number;
}

export interface SpotifySearchResponse {
  tracks: {
    items: SpotifyTrack[];
    total: number;
    limit: number;
    offset: number;
  };
}

// OpenRouter API Types
export interface OpenRouterMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

export interface OpenRouterChatRequest {
  model: string;
  messages: OpenRouterMessage[];
  max_tokens?: number;
  temperature?: number;
  top_p?: number;
  frequency_penalty?: number;
  presence_penalty?: number;
}

export interface OpenRouterChatResponse {
  id: string;
  object: string;
  created: number;
  model: string;
  choices: Array<{
    index: number;
    message: OpenRouterMessage;
    finish_reason: string;
  }>;
  usage: {
    prompt_tokens: number;
    completion_tokens: number;
    total_tokens: number;
  };
}

// Request/Response wrapper types
export interface ApiRequestConfig {
  method: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
  url: string;
  headers?: Record<string, string>;
  data?: any;
  params?: Record<string, any>;
  timeout?: number;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  limit: number;
  offset: number;
  next?: string | null;
  previous?: string | null;
}